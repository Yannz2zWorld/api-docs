'use strict';
// Server utama Yannz API (Express di Vercel).
// Halaman: / login, /home, /docs, /price, /panel (khusus owner).
// Endpoint diambil dari folder plugin/, formatnya ada di plugin/README.md.
require('dotenv').config({ quiet: true });
const express = require('express');
const fs = require('fs');
const path = require('path');
const rateLimit = require('express-rate-limit');
const settings = require('./settings');
const userService = require('./services/userService');
const maintenanceService = require('./services/maintenanceService');
const endpointService = require('./services/endpointService');
const { healthCheck, checkSchema } = require('./lib/db');
const { classifyDatabaseError, missingAuthConfig } = require('./lib/authErrors');
const { loadAccount, pageNeedsLogin } = require('./lib/session');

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

// ---------- Header keamanan ----------
app.use((request, response, next) => {
  response.set('X-Content-Type-Options', 'nosniff');
  response.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.set('X-Frame-Options', 'DENY');
  response.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=(), usb=()');
  response.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  response.set('Content-Security-Policy', [
    "default-src 'self'",
    "script-src 'self' https://challenges.cloudflare.com",
    "frame-src https://challenges.cloudflare.com",
    "style-src 'self'",
    "img-src 'self' data: https:",
    "connect-src 'self'",
    "font-src 'self'",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'"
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

// ---------- File statis ----------
app.use('/assets', express.static(path.join(VIEWS_FOLDER, 'assets'), { maxAge: '1h' }));
app.get('/favicon.ico', (request, response) => response.sendFile(path.join(VIEWS_FOLDER, 'assets', 'favicon.ico')));
app.get('/apple-touch-icon.png', (request, response) => response.sendFile(path.join(VIEWS_FOLDER, 'assets', 'apple-touch-icon.png')));

// ?v=hash di link css/js biar browser nggak nyangkut di file lama abis update
const assetVersion = (() => {
  const hash = require('crypto').createHash('sha256');
  const assetFolder = path.join(VIEWS_FOLDER, 'assets');
  for (const fileName of fs.readdirSync(assetFolder).sort()) {
    if (/\.(css|js)$/.test(fileName)) hash.update(fs.readFileSync(path.join(assetFolder, fileName)));
  }
  return hash.digest('hex').slice(0, 10);
})();
const pageCache = new Map();
function sendPage(response, pageName, statusCode = 200) {
  if (!pageCache.has(pageName)) {
    const pageHtml = fs.readFileSync(path.join(VIEWS_FOLDER, `${pageName}.html`), 'utf8')
      .replace(/(["'])(\/assets\/[A-Za-z0-9._-]+\.(?:css|js))\1/g, `$1$2?v=${assetVersion}$1`);
    pageCache.set(pageName, pageHtml);
  }
  let pageHtml = pageCache.get(pageName);
  // animasi pembuka sekali per sesi (cookie tanpa Max-Age, ilang pas browser ditutup)
  if (!['404', 'maintenance'].includes(pageName) && !/(?:^|;\s*)yannz_intro=1/.test(response.req.headers.cookie || '')) {
    pageHtml = pageHtml.replace('<html lang="id">', '<html lang="id" class="intro">');
    response.append('Set-Cookie', 'yannz_intro=1; Path=/; SameSite=Lax; Secure; HttpOnly');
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
const OPEN_DURING_MAINTENANCE = new Set(['/', '/webhooks/payment', '/auth/config', '/auth/logout', '/auth/google', '/auth/google/callback', '/account/announcement', '/account/visitor', '/health', '/health/database']);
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
app.get('/api/endpoints', async (request, response, next) => {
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
