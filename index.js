'use strict';
// Server utama Yannz API (Express di Vercel).
// Halaman: / login, /home, /docs, /price, /panel (khusus owner).
// Endpoint diambil dari folder plugin/, formatnya ada di plugin/README.md.
require('dotenv').config({ quiet: true });
const express = require('express');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const rateLimit = require('express-rate-limit');
const JavaScriptObfuscator = require('javascript-obfuscator');
const settings = require('./settings');
const userService = require('./services/userService');
const maintenanceService = require('./services/maintenanceService');
const turnstileService = require('./services/turnstileService');
const endpointService = require('./services/endpointService');
const { healthCheck, checkSchema } = require('./lib/db');
const { classifyDatabaseError, missingAuthConfig } = require('./lib/authErrors');
const { loadAccount, pageNeedsLogin, apiNeedsLogin } = require('./lib/session');

const app = express();
const PORT = process.env.PORT || 3000;
const VIEWS_FOLDER = path.join(__dirname, 'views');

{
  // cuma nama env-nya yang di-log, isinya jangan
  const missingSettings = [...missingAuthConfig(), ...(process.env.DATABASE_URL ? [] : ['DATABASE_URL'])];
  if (missingSettings.length) console.error('Environment belum lengkap:', missingSettings.join(', '));
}

app.set('trust proxy', 1);
app.disable('x-powered-by');
app.set('json spaces', 2);

// ---------- Blokir bot scraper & website downloader ----------
const BLOCKED_BOT_PATTERNS = [
  /httrack/i, /wget/i, /curl\/[0-9]/i, /libwww/i, /crawler/i, /spider/i, /scraper/i,
  /python-requests/i, /python-urllib/i, /aiohttp/i, /httpx/i, /scrapy/i,
  /go-http-client/i, /java\//i, /okhttp/i, /axios/i, /node-fetch/i, /undici/i,
  /telegrambot/i, /discordbot/i, /whatsapp/i, /slackbot/i, /facebookexternalhit/i,
  /googlebot/i, /bingbot/i, /yandexbot/i, /baiduspider/i, /duckduckbot/i,
  /semrushbot/i, /ahrefsbot/i, /mj12bot/i, /dotbot/i, /petalbot/i,
  /webcopier/i, /offline.browser/i, /website.mirroring/i, /sitesucker/i, /webzip/i,
  /teleport/i, /nutch/i, /archive/i, /heritrix/i, /linkchecker/i
];
// path yang dicoba tools buat scrape source code / konfigurasi
const BLOCKED_PATHS = /\.(zip|tar|gz|rar|7z|bak|sql|env|git|svn|DS_Store|log|conf|cfg|ini|yml|yaml|toml|xml|wsdl|sh|bash|ps1|bat|cmd|py|rb|php|asp|jsp|cgi|pl)$/i;
const SOURCE_PROBE_PATHS = /^\/(\.git|\.svn|\.env|\.config|node_modules|package\.json|package-lock\.json|vercel\.json|\.vercel|tsconfig|webpack|\.next|api-docs|src|dist|build|backup|old|test|admin)/i;

app.use((request, response, next) => {
  const userAgent = request.get('user-agent') || '';
  // bot scraper langsung ditolak (kecuali /api/ endpoint — itu memang buat dipanggil)
  if (!request.path.startsWith('/api/') && BLOCKED_BOT_PATTERNS.some((botPattern) => botPattern.test(userAgent))) {
    return response.status(403).type('text/plain').send('Forbidden');
  }
  // path yang nyoba akses file sumber / konfigurasi
  if (BLOCKED_PATHS.test(request.path) || SOURCE_PROBE_PATHS.test(request.path)) {
    return response.status(404).type('text/plain').send('Not Found');
  }
  // block kalau nggak ada user-agent (kecuali API endpoint & health check)
  if (!userAgent && !request.path.startsWith('/api/') && !request.path.startsWith('/health') && !request.path.startsWith('/webhooks')) {
    return response.status(403).type('text/plain').send('Forbidden');
  }
  next();
});

// ---------- Header keamanan (max hardening) ----------
app.use((request, response, next) => {
  response.set('X-Content-Type-Options', 'nosniff');
  response.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.set('X-Frame-Options', 'DENY');
  response.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), magnetometer=(), gyroscope=(), accelerometer=()');
  response.set('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload');
  response.set('Cross-Origin-Opener-Policy', 'same-origin');
  response.set('Cross-Origin-Resource-Policy', 'same-origin');
  response.set('X-DNS-Prefetch-Control', 'off');
  response.set('X-Download-Options', 'noopen');
  response.set('X-Permitted-Cross-Domain-Policies', 'none');
  response.set('Content-Security-Policy', [
    "default-src 'none'",
    "script-src 'self' https://challenges.cloudflare.com",
    "style-src 'self'",
    "img-src 'self' data: https:",
    "media-src 'self' data: blob: https:",
    "connect-src 'self' https://challenges.cloudflare.com",
    "font-src 'self'",
    "frame-src https://challenges.cloudflare.com",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'",
    "upgrade-insecure-requests"
  ].join('; '));
  next();
});

// webhook harus sebelum express.json, butuh body mentah buat cek signature
const premiumRoutes = require('./routes/premium');
app.use(premiumRoutes.webhookRouter);

const normalJsonParser = express.json({ limit: '100kb' });
const imageJsonParser = express.json({ limit: '2mb' });
app.use((request, response, next) => (premiumRoutes.LARGE_BODY_PATHS.test(request.path) ? imageJsonParser : normalJsonParser)(request, response, next));
app.use(express.urlencoded({ extended: false, limit: '100kb' }));

// ---------- Batas request ----------
const isPageAsset = (request) => request.method === 'GET' && (request.path.startsWith('/assets/') || /^\/(favicon\.(ico|png)|apple-touch-icon\.png)$/.test(request.path));
app.use(rateLimit({
  windowMs: 60 * 1000,
  limit: Number(process.env.RATE_LIMIT_PER_MINUTE) || 120,
  standardHeaders: true,
  legacyHeaders: false,
  skip: isPageAsset,
  message: { status: false, creator: settings.creatorName, message: 'Kebanyakan request dari IP kamu. Coba lagi sebentar lagi ya.' }
}));
app.use(['/auth/login', '/auth/register', '/auth/email', '/auth/password', '/auth/google'], rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: Number(process.env.AUTH_RATE_LIMIT_PER_15MIN) || 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, error: 'AUTH_RATE_LIMIT', message: 'Kebanyakan percobaan login. Coba lagi nanti ya.' }
}));

// ---------- CSRF: POST akun & panel harus dari situs sendiri ----------
app.use(['/auth', '/account', '/panel'], (request, response, next) => {
  if (request.method === 'GET') return next();
  const requestOrigin = request.get('origin');
  const ownOrigin = `${request.protocol}://${request.get('host')}`;
  if ((requestOrigin && requestOrigin !== ownOrigin) || request.get('sec-fetch-site') === 'cross-site') {
    return response.status(403).json({ success: false, error: 'CSRF_BLOCKED', message: 'Request dari situs ini nggak diizinkan.' });
  }
  next();
});

// ---------- File statis (JS di-obfuscate) ----------
// JS diacak level berat (javascript-obfuscator) supaya nggak bisa dibaca atau di-copy:
// teks dikunci RC4, alur kode diacak, ada kode palsu, dan kodenya rusak sendiri kalau dirapikan.
// Jebakan DevTools (debugProtection) nggak dipakai: butuh eval, sedangkan CSP web ini nolak eval.
// renameGlobals mati supaya YannApi tetap bisa dipakai antar file.
// Hasilnya disimpan di memori, jadi cuma request pertama tiap file yang agak lama.
const OBFUSCATOR_OPTIONS = {
  target: 'browser',
  seed: 2026,
  compact: true,
  simplify: true,
  controlFlowFlattening: true,
  controlFlowFlatteningThreshold: 0.5,
  deadCodeInjection: true,
  deadCodeInjectionThreshold: 0.2,
  debugProtection: false,
  disableConsoleOutput: true,
  identifierNamesGenerator: 'hexadecimal',
  renameGlobals: false,
  renameProperties: false,
  numbersToExpressions: true,
  selfDefending: true,
  splitStrings: true,
  splitStringsChunkLength: 10,
  stringArray: true,
  stringArrayThreshold: 1,
  stringArrayEncoding: ['rc4'],
  stringArrayIndexShift: true,
  stringArrayRotate: true,
  stringArrayShuffle: true,
  stringArrayWrappersCount: 2,
  stringArrayWrappersChainedCalls: true,
  stringArrayWrappersParametersMaxCount: 3,
  stringArrayWrappersType: 'function',
  stringArrayCallsTransform: true,
  stringArrayCallsTransformThreshold: 0.5,
  transformObjectKeys: true,
  unicodeEscapeSequence: false
};
const obfuscatedAssets = new Map();
function obfuscateJs(source) {
  return JavaScriptObfuscator.obfuscate(source, OBFUSCATOR_OPTIONS).getObfuscatedCode();
}
function getObfuscatedAsset(fileName) {
  if (obfuscatedAssets.has(fileName)) return obfuscatedAssets.get(fileName);
  const filePath = path.join(VIEWS_FOLDER, 'assets', fileName);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, 'utf8');
  const content = fileName.endsWith('.js') ? obfuscateJs(raw) : raw;
  obfuscatedAssets.set(fileName, content);
  return content;
}
// JS files served obfuscated, everything else static
app.get('/assets/:fileName', (request, response) => {
  const { fileName } = request.params;
  // block source map & hidden files
  if (fileName.startsWith('.') || fileName.endsWith('.map')) return response.status(404).send('Not Found');
  if (fileName.endsWith('.js')) {
    const content = getObfuscatedAsset(fileName);
    if (!content) return response.status(404).send('Not Found');
    return response.set({ 'Content-Type': 'application/javascript; charset=utf-8', 'Cache-Control': 'public, max-age=3600', 'X-Content-Type-Options': 'nosniff' }).send(content);
  }
  // CSS, gambar, font: serve biasa
  response.sendFile(path.join(VIEWS_FOLDER, 'assets', fileName), { maxAge: '1h' });
});
// font di subfolder assets/fonts (rute /assets/:fileName di atas cuma 1 level)
app.get('/assets/fonts/:fileName', (request, response) => {
  if (!/^[A-Za-z0-9_-]+\.ttf$/.test(request.params.fileName)) return response.status(404).send('Not Found');
  response.sendFile(path.join(VIEWS_FOLDER, 'assets', 'fonts', request.params.fileName), { maxAge: '30d' }, (error) => {
    if (error && !response.headersSent) response.status(404).send('Not Found');
  });
});
app.get('/favicon.ico', (request, response) => response.sendFile(path.join(VIEWS_FOLDER, 'assets', 'favicon.ico')));
app.get('/apple-touch-icon.png', (request, response) => response.sendFile(path.join(VIEWS_FOLDER, 'assets', 'apple-touch-icon.png')));

// ?v=hash di link css/js biar browser nggak nyangkut di file lama abis update
const assetVersion = (() => {
  const hash = crypto.createHash('sha256');
  const assetFolder = path.join(VIEWS_FOLDER, 'assets');
  for (const fileName of fs.readdirSync(assetFolder).sort()) {
    if (/\.(css|js)$/.test(fileName)) hash.update(fs.readFileSync(path.join(assetFolder, fileName)));
  }
  return hash.digest('hex').slice(0, 10);
})();
// ---------- Verifikasi keamanan pas buka web (Cloudflare Turnstile) ----------
// Halaman web ditahan sampai lolos Turnstile, cukup sekali pas buka web (refresh nggak diverifikasi ulang).
// Abis lolos, server ngasih tiket yang ditandatangani pakai AUTH_SECRET biar nggak bisa dipalsuin.
// Cookie tiketnya tanpa Max-Age (ilang pas browser ditutup), isinya sendiri hangus paling lama 12 jam.
const VERIFY_PASS_SECONDS = 12 * 60 * 60;
function signVerifyPass(expiresAt) {
  return crypto.createHmac('sha256', 'page-verify:' + (process.env.AUTH_SECRET || '')).update(String(expiresAt)).digest('base64url');
}
function hasVerifyPass(cookieHeader) {
  const passMatch = cookieHeader.match(/(?:^|;\s*)yannz_verified=(\d+)\.([A-Za-z0-9_-]+)/);
  if (!passMatch || Number(passMatch[1]) < Date.now()) return false;
  const expectedSignature = Buffer.from(signVerifyPass(passMatch[1]));
  const givenSignature = Buffer.from(passMatch[2]);
  return expectedSignature.length === givenSignature.length && crypto.timingSafeEqual(expectedSignature, givenSignature);
}
function verifyPageHtml(hostName) {
  const safeHostName = String(hostName || 'apiz2z.web.id').replace(/[^A-Za-z0-9.-]/g, '');
  return `<!DOCTYPE html>
<html lang="id" data-verify="${turnstileService.siteKey().replace(/[^A-Za-z0-9_-]/g, '')}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#000000">
  <meta name="robots" content="noindex">
  <title>Bentar… · Yannz API</title>
  <link rel="icon" href="/assets/favicon.png">
  <link rel="stylesheet" href="/assets/style.css?v=${assetVersion}">
  <script src="/assets/common.js?v=${assetVersion}" defer></script>
</head>
<body class="verify-page">
  <main class="verify-wrap">
    <div class="verify-brand"><img src="/assets/favicon.png" alt="" width="48" height="48"><span>${safeHostName}</span></div>
    <h1>Melakukan verifikasi keamanan</h1>
    <p class="verify-text">Situs web menggunakan layanan keamanan untuk melindungi dari bot jahat. Halaman ini ditampilkan selama kami memverifikasi bahwa Anda bukan bot.</p>
    <div class="verify-box" data-part="verify-box"></div>
    <p class="verify-message" data-part="verify-message" hidden></p>
  </main>
  <footer class="verify-footer"></footer>
</body>
</html>`;
}
app.post('/auth/verify', async (request, response) => {
  const verifyResult = await turnstileService.verify(request.body && request.body.turnstileToken, (request.ip || '').replace(/^::ffff:/, '') || undefined);
  if (!verifyResult.ok) return response.status(verifyResult.status).json({ success: false, error: verifyResult.error, message: verifyResult.message });
  const expiresAt = Date.now() + VERIFY_PASS_SECONDS * 1000;
  response.append('Set-Cookie', `yannz_verified=${expiresAt}.${signVerifyPass(expiresAt)}; Path=/; SameSite=Lax; Secure; HttpOnly`);
  response.json({ success: true });
});

const pageCache = new Map();
function sendPage(response, pageName, statusCode = 200) {
  if (!pageCache.has(pageName)) {
    const pageHtml = fs.readFileSync(path.join(VIEWS_FOLDER, `${pageName}.html`), 'utf8')
      .replace(/(["'])(\/assets\/[A-Za-z0-9._-]+\.(?:css|js))\1/g, `$1$2?v=${assetVersion}$1`);
    pageCache.set(pageName, pageHtml);
  }
  let pageHtml = pageCache.get(pageName);
  const cookieHeader = response.req.headers.cookie || '';
  // Buka web = animasi pembuka diputar: diputar lagi kalau udah lewat 10 detik dari animasi terakhir (cookie hangus sendiri setelah 10 detik).
  // Nilainya "2" supaya cookie lama "1" (yang berlaku sampai browser ditutup) nggak bikin animasi ketahan.
  const isOpening = !['404', 'maintenance'].includes(pageName) && !/(?:^|;\s*)yannz_intro=2/.test(cookieHeader);
  // Pas buka web harus lolos verifikasi keamanan dulu (endpoint /api nggak kena)
  if (!['404', 'maintenance'].includes(pageName) && turnstileService.isEnabled() && !hasVerifyPass(cookieHeader)) {
    return response.status(200).set('Cache-Control', 'no-store').type('html').send(verifyPageHtml(response.req.hostname));
  }
  if (isOpening) {
    pageHtml = pageHtml.replace('<html lang="id">', '<html lang="id" class="intro">');
    response.append('Set-Cookie', 'yannz_intro=2; Max-Age=10; Path=/; SameSite=Lax; Secure; HttpOnly');
  }
  response.status(statusCode).set('Cache-Control', 'no-store').type('html').send(pageHtml);
}

// ---------- Kesehatan server ----------
app.get('/health', (request, response) => response.json({ status: 'ok' }));
app.get('/health/database', async (request, response) => {
  try {
    if (!(await healthCheck())) return response.status(503).json({ database: 'disconnected' });
    const schemaState = await checkSchema();
    if (!schemaState.ok) return response.status(503).json({ database: 'connected', schema: 'migration_required', missing: schemaState.missing });
    response.json({ database: 'connected', schema: 'ok' });
  } catch (error) {
    response.status(503).json({ database: 'disconnected', error: classifyDatabaseError(error).error });
  }
});

// ---------- Maintenance: semua ditutup kecuali owner ----------
const OPEN_DURING_MAINTENANCE = new Set(['/', '/cron/health', '/webhooks/payment', '/auth/config', '/auth/logout', '/auth/google', '/auth/google/callback', '/account/announcement', '/account/visitor', '/health', '/health/database']);
app.use(async (request, response, next) => {
  if (request.path.startsWith('/assets/') || OPEN_DURING_MAINTENANCE.has(request.path)) return next();
  let maintenanceState;
  try { maintenanceState = await maintenanceService.state(); } catch { return next(); }
  if (!maintenanceState.enabled) return next();
  // login email pas maintenance: cuma email owner yang lolos
  if (request.method === 'POST' && request.path === '/auth/login' && userService.isOwnerEmail(request.body && request.body.email)) return next();
  try {
    const account = await loadAccount(request, response);
    if (account && account.isOwner) return next();
  } catch { /* db error: tetap anggap maintenance */ }
  const wantsJson = request.path.startsWith('/api/') || request.path.startsWith('/auth/') || request.path.startsWith('/account/') || request.path.startsWith('/panel/api/');
  if (wantsJson) return response.status(503).json({ status: false, success: false, error: 'MAINTENANCE', message: maintenanceState.message });
  sendPage(response, 'maintenance', 503);
});

// ---------- Akun, login, Dev Panel ----------
app.use(require('./routes/account'));
app.use(require('./routes/googleAuth'));
app.use(require('./routes/auth')());
app.use(require('./routes/panel'));
app.use(premiumRoutes.router);

// ---------- Endpoint dari plugin/ ----------
endpointService.loadEndpoints(app);
app.get('/api/endpoints', apiNeedsLogin, async (request, response, next) => {
  try {
    response.set('Cache-Control', 'no-store');
    const endpoints = await endpointService.listEndpoints();
    response.json({ status: true, creator: settings.creatorName, total: endpoints.length, endpoints });
  } catch (error) {
    next(error);
  }
});
app.get('/api/settings', (request, response) => {
  response.json({
    webName: settings.webName,
    apiTitle: settings.apiTitle,
    creatorName: settings.creatorName,
    links: {
      whatsapp: settings.whatsappLink,
      github: settings.githubLink,
      instagram: settings.instagramLink,
      telegram: settings.telegramLink,
      whatsappChannel: settings.whatsappChannelLink
    }
  });
});

// ---------- Halaman ----------
app.get('/', async (request, response, next) => {
  try {
    const account = await loadAccount(request, response).catch(() => null);
    if (account) return response.redirect('/home');
    sendPage(response, 'login');
  } catch (error) {
    next(error);
  }
});
app.get('/home', pageNeedsLogin, (request, response) => sendPage(response, 'home'));
app.get('/docs', (request, response) => sendPage(response, 'docs'));
app.get('/price', pageNeedsLogin, (request, response) => sendPage(response, 'premium'));
app.get('/profile', pageNeedsLogin, (request, response) => sendPage(response, 'profile'));
app.get('/panel', pageNeedsLogin, (request, response) => {
  if (!request.account.isOwner) return sendPage(response, '404', 404);
  sendPage(response, 'panel');
});
// alamat versi lama dialihin
app.get(['/api', '/premium', '/owner', '/developer', '/owner-login', '/developer-login'], (request, response) => {
  if (request.path === '/premium') return response.redirect(301, '/price');
  response.redirect(request.path === '/api' ? '/docs' : request.path.endsWith('login') ? '/' : '/panel');
});

// ---------- 404 dan error ----------
app.use((request, response) => {
  if (request.path.startsWith('/api/') || request.path.startsWith('/panel/api/') || request.path.startsWith('/account/')) {
    return response.status(404).json({ status: false, creator: settings.creatorName, message: 'Endpoint-nya nggak ada.' });
  }
  sendPage(response, '404', 404);
});

app.use((error, request, response, next) => {
  if (response.headersSent) return next(error);
  if (error && error.type === 'entity.too.large') return response.status(413).json({ success: false, error: 'BODY_TOO_LARGE', message: 'Data yang dikirim kegedean.' });
  if (error && error.type === 'entity.parse.failed') return response.status(400).json({ success: false, error: 'BAD_JSON', message: 'Format JSON-nya salah.' });
  if (error && error.isDatabaseError) {
    const databaseError = classifyDatabaseError(error);
    console.error('Database gagal:', { path: request.path, error: databaseError.error, code: databaseError.code });
    return response.status(503).json({ success: false, error: databaseError.error, message: 'Layanannya lagi nggak bisa dipakai. Coba lagi bentar ya.' });
  }
  console.error('Server error:', { path: request.path, name: (error && error.name) || null, code: (error && error.code) || null });
  response.status(500).json({ success: false, error: 'INTERNAL_ERROR', message: 'Ada masalah di server. Coba lagi sebentar ya.' });
});

if (require.main === module) {
  app.listen(PORT, () => console.log(`Yannz API jalan di port ${PORT}`));
}

module.exports = app;
