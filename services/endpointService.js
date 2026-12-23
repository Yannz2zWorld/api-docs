'use strict';
// Load endpoint dari plugin/ (1 file = 1 endpoint, format di plugin/README.md) terus pasang ke Express.
// Jawaban selalu JSON: { status, creator, result } atau { status, message }.
// Dev Panel bisa nimpa nama, deskripsi, kategori, plan, sembunyiin, atau hapus (tabel endpoint_settings).
const fs = require('fs');
const path = require('path');
const settings = require('../settings');
const cdnUploadService = require('./cdnUploadService');
const apiKeyService = require('./apiKeyService');
const premiumService = require('./premiumService');
const healthService = require('./healthService');
const { loadAccount } = require('../lib/session');
const { query } = require('../lib/db');
const { readKyzzAccess, isKyzzPathOpen } = require('../lib/kyzzProxy');

const PLUGIN_FOLDER = path.join(__dirname, '..', 'plugin');
const loadedEndpoints = [];
// setelan dari Dev Panel di-cache sebentar, biar tiap request nggak nanya database
const SETTINGS_CACHE_MS = 15000;
const ENDPOINT_TIERS = ['FREE', ...premiumService.PACKAGE_TIERS];
// kategori yang isinya mirip digabung jadi satu di Docs & Panel. Kategori dari setelan Panel tetap menang.
const CATEGORY_MERGES = {
  'Ai Image': 'Ai',
  'Anime Hen': 'Anime',
  Ephoto: 'Maker', Textpro: 'Maker', Canvas: 'Maker',
  Editor: 'Image',
  Audio: 'Music',
  Asupan: 'Random', Cecan: 'Random',
  Meme: 'Fun',
  Information: 'Berita',
  Uploader: 'Tools'
};
let settingsByPath = new Map();
let settingsLoadedAt = 0;

async function readEndpointSettings(forceReload = false) {
  if (!forceReload && Date.now() - settingsLoadedAt < SETTINGS_CACHE_MS) return settingsByPath;
  try {
    const settingRows = await query('SELECT * FROM endpoint_settings');
    settingsByPath = new Map(settingRows.map((settingRow) => [settingRow.path, settingRow]));
    settingsLoadedAt = Date.now();
  } catch (error) {
    // database lagi gangguan: pakai setelan terakhir yang ada
  }
  return settingsByPath;
}

// rank minimal yang kepake: setelan Panel kalau ada, kalau nggak dari file. null = gratis.
function readRequiredTier(endpoint, settingRow) {
  if (settingRow && settingRow.required_tier) return settingRow.required_tier === 'FREE' ? null : settingRow.required_tier;
  return endpoint.requiredTier;
}

function readEndpointProblem(endpoint) {
  if (!endpoint || typeof endpoint !== 'object') return 'isi file bukan object';
  if (typeof endpoint.name !== 'string' || !endpoint.name.trim()) return 'name kosong';
  if (typeof endpoint.path !== 'string' || !/^\/api\/[a-z0-9/._-]+$/i.test(endpoint.path)) return 'path harus diawali /api/';
  if (!['GET', 'POST'].includes(String(endpoint.method || 'GET').toUpperCase())) return 'method harus GET atau POST';
  if (typeof endpoint.run !== 'function') return 'run bukan function';
  if (![undefined, true, false, ...premiumService.PACKAGE_TIERS].includes(endpoint.premium)) {
    return 'premium harus true / false / PREMIUM / SULTAN / SEPUH / FREEDOM';
  }
  return '';
}

// yang tampil di Docs: isi file ditimpa setelan Panel
function describeEndpoint(endpoint, settingRow) {
  const requiredTier = readRequiredTier(endpoint, settingRow);
  return {
    name: (settingRow && settingRow.custom_name) || endpoint.name,
    category: (settingRow && settingRow.custom_category) || CATEGORY_MERGES[endpoint.category] || endpoint.category || 'Lainnya',
    path: endpoint.path,
    method: endpoint.method,
    description: (settingRow && settingRow.custom_description) || endpoint.description || '',
    premium: Boolean(requiredTier),
    requiredTier,
    parameters: endpoint.parameters
  };
}

// Endpoint Premium: lewat ?apikey= atau header x-api-key, atau dari browser yang lagi login (tombol Coba di Docs).
// Cek rank minimal endpoint-nya, terus potong jatah request harian.
async function checkPremiumAccess(request, response, requiredTier) {
  const givenKey = request.get('x-api-key') || request.query.apikey || '';
  let userId;
  let premiumState;
  // key buatan dev: jatah harian dihitung per key
  let devKeyId = null;
  if (givenKey) {
    const keyOwner = await apiKeyService.findKeyOwner(givenKey);
    if (!keyOwner || keyOwner.userStatus !== 'active') return { statusCode: 401, message: 'API key-nya salah atau udah nggak berlaku.' };
    userId = keyOwner.userId;
    if (keyOwner.keyTier) {
      devKeyId = keyOwner.keyId;
      premiumState = premiumService.readKeyPremiumState(keyOwner.keyTier);
    } else {
      premiumState = premiumService.readPremiumState({
        email: keyOwner.email, tier: keyOwner.tier, tier_expires_at: keyOwner.tierExpiresAt, permanent_tier: keyOwner.permanentTier
      });
    }
  } else {
    const account = await loadAccount(request, response).catch(() => null);
    if (!account) return { statusCode: 401, message: 'Endpoint Premium butuh apikey. Bikin dulu di halaman Home ya.' };
    userId = account.id;
    premiumState = await premiumService.readUserPremium(account.id);
  }
  if (!premiumService.hasTierAccess(premiumState, requiredTier)) {
    const tierText = requiredTier === 'PREMIUM' ? 'Premium' : `rank ${requiredTier} ke atas`;
    return { statusCode: 403, message: `Endpoint ini khusus ${tierText}. Ambil paketnya di /price.` };
  }
  if (premiumState.isOwner) return null;
  const stillHasQuota = devKeyId
    ? await premiumService.useKeyDailyRequest(devKeyId, premiumState.dailyRequestLimit)
    : await premiumService.useDailyRequest(userId, premiumState.dailyRequestLimit);
  if (!stillHasQuota) {
    return { statusCode: 429, message: `Jatah ${premiumState.dailyRequestLimit.toLocaleString('id-ID')} request hari ini udah habis. Reset jam 00.00 WIB, atau naik rank di /price.` };
  }
  return null;
}

// ---------- Clone: fitur yang sama dari sumber beda ----------
// Docs cuma nampilin 1 per fitur. Kalau yang utama error dari sumbernya, request yang sama dicoba ke clone berikutnya.
// Dinonic sumber utama: kalau fiturnya ada di Dinonic, Dinonic dicoba duluan, sisanya jadi cadangan.
// Theresav paling akhir: cadangan kalau sumber lain gagal.
const SOURCE_ORDER = ['local', 'dinonic', 'nexray', 'kyzz', 'pitucode', 'botcahx', 'siputzx', 'apicloud', 'anabot', 'somerandom', 'theresav'];
const CATEGORY_ALIASES = { download: 'downloader', game: 'games', news: 'berita' };
// fitur sama, nama beda
const NAME_ALIASES = { yts: 'youtube', npm: 'npmjs', lirik: 'lyrics', cnbc: 'cnbcindonesia', hdvid: 'hdvideo', duckai: 'duck' };
// fitur sama tapi path-nya beda jauh (beda kategori): path -> path utamanya. Jadi saling cadangan & cuma tampil 1 di Docs.
const SAME_FEATURE_PATHS = {
  '/api/manga/komiku/search': '/api/anime/komiku/search',
  '/api/news/cuaca': '/api/information/cuaca',
  '/api/news/gempa': '/api/information/gempa',
  '/api/islamic/jadwal-sholat': '/api/information/jadwalsholat',
  '/api/canvas/fake-dana': '/api/maker/fakedana',
  '/api/canvas/pak-ustadz': '/api/maker/ustadz',
  '/api/tools/nik': '/api/tools/nikparse',
  '/api/cecan/China': '/api/random/cecan/china',
  '/api/cecan/Indonesia': '/api/random/cecan/indonesia',
  '/api/cecan/Japan': '/api/random/cecan/japan',
  '/api/cecan/Korea': '/api/random/cecan/korea',
  '/api/cecan/Thailand': '/api/random/cecan/thailand',
  '/api/cecan/Vietnam': '/api/random/cecan/vietnam'
};
// cadangan terakhir dari fitur lain yang bisa ngerjain hal yang sama (tetap tampil sendiri di Docs)
const EXTRA_FALLBACK_PATHS = {
  '/api/downloader/ytmp4': ['/api/downloader/aio', '/api/download/aio']
};
const PARAMETER_ALIASES = [
  ['q', 'query', 'text', 'search', 'keyword', 'prompt', 'message', 'pesan', 'question', 'ask'],
  ['url', 'link', 'videourl', 'video_url']
];
const cloneGroups = new Map();

// contoh: /api/ai/gemini & /api/ai/gemini-v2, /api/berita/cnn & /api/news/cnn,
// /api/downloader/v1/instagram & /api/download/instagram -> kunci sama
function readCloneKey(endpoint) {
  // standalone: tiap versi memang beda, jangan digabung
  if (endpoint.standalone) return endpoint.path;
  const mainPath = SAME_FEATURE_PATHS[endpoint.path] || endpoint.path;
  const pathParts = mainPath.replace(/-v\d+$/, '').split('/').slice(2).filter((pathPart) => !/^v\d+$/i.test(pathPart));
  const categoryPart = String(pathParts.shift() || '').toLowerCase();
  const namePart = pathParts.join('').toLowerCase().replace(/[^a-z0-9]/g, '');
  return (CATEGORY_ALIASES[categoryPart] || categoryPart) + '/' + (NAME_ALIASES[namePart] || namePart);
}

function addToCloneGroup(endpoint) {
  const cloneKey = readCloneKey(endpoint);
  if (!cloneGroups.has(cloneKey)) cloneGroups.set(cloneKey, []);
  const cloneGroup = cloneGroups.get(cloneKey);
  cloneGroup.push(endpoint);
  // yang utama: sumber lokal dulu, terus dinonic, nexray, kyzz, pitucode, theresav. Path tanpa -v2 didahulukan.
  cloneGroup.sort((firstEndpoint, secondEndpoint) =>
    (SOURCE_ORDER.indexOf(firstEndpoint.source || 'local') - SOURCE_ORDER.indexOf(secondEndpoint.source || 'local'))
    || (firstEndpoint.path.length - secondEndpoint.path.length));
}

// error dari sumber (server mati, kelamaan, ditolak) -> boleh pindah ke clone. Error 400 = input user salah, nggak dipindah,
// kecuali sumbernya minta dicoba ke sumber lain (tryOtherSource, contoh: dinonic).
function isSourceProblem(error) {
  const statusCode = Number(error && error.statusCode);
  return Boolean(error && error.tryOtherSource) || !statusCode || statusCode >= 500 || [401, 403, 404, 408, 429].includes(statusCode);
}

// clone boleh dipakai kalau nggak dihapus dari Panel & rank-nya nggak lebih tinggi dari endpoint asal
function isUsableClone(cloneEndpoint, requiredTier, settingMap) {
  const cloneSettingRow = settingMap.get(cloneEndpoint.path);
  if (cloneSettingRow && cloneSettingRow.deleted) return false;
  const cloneTier = readRequiredTier(cloneEndpoint, cloneSettingRow);
  return !(cloneTier && (!requiredTier || ENDPOINT_TIERS.indexOf(cloneTier) > ENDPOINT_TIERS.indexOf(requiredTier)));
}

// endpoint dinonic buat fitur yang sama, dicoba duluan sebelum endpoint yang dipanggil. null = nggak ada.
// Sumber lokal (scraper sendiri), theresav, botcahx, apicloud, siputzx & anabot nggak didahului dinonic:
// bentuk jawabannya tetap (dipakai langsung sama bot), dinonic jadi cadangan aja.
async function findDinonicLead(endpoint, requiredTier) {
  if (['dinonic', 'local', 'theresav', 'botcahx', 'apicloud', 'siputzx', 'anabot'].includes(endpoint.source)) return null;
  const settingMap = await readEndpointSettings();
  return (cloneGroups.get(readCloneKey(endpoint)) || [])
    .find((cloneEndpoint) => cloneEndpoint.source === 'dinonic' && isUsableClone(cloneEndpoint, requiredTier, settingMap)) || null;
}

// nama parameter clone bisa beda (q vs query), nilainya dipindahin. null = clone nggak bisa dipakai.
function mapValuesForClone(givenValues, cloneEndpoint) {
  const cloneValues = {};
  const usedNames = new Set();
  for (const parameter of cloneEndpoint.parameters) {
    if (givenValues[parameter.name] !== undefined && givenValues[parameter.name] !== '') {
      cloneValues[parameter.name] = givenValues[parameter.name];
      usedNames.add(parameter.name);
      continue;
    }
    const aliasGroup = PARAMETER_ALIASES.find((parameterGroup) => parameterGroup.includes(parameter.name.toLowerCase()));
    const aliasName = aliasGroup && Object.keys(givenValues).find((givenName) => !usedNames.has(givenName) && aliasGroup.includes(givenName.toLowerCase()));
    if (aliasName) {
      cloneValues[parameter.name] = givenValues[aliasName];
      usedNames.add(aliasName);
    }
  }
  const leftoverNames = Object.keys(givenValues).filter((givenName) => !usedNames.has(givenName));
  const missingParameters = cloneEndpoint.parameters.filter((parameter) => parameter.required && cloneValues[parameter.name] === undefined);
  if (missingParameters.length === 1 && leftoverNames.length === 1) {
    cloneValues[missingParameters[0].name] = givenValues[leftoverNames[0]];
    return cloneValues;
  }
  return missingParameters.length ? null : cloneValues;
}

// coba clone satu-satu. Clone yang dihapus / rank-nya lebih tinggi dari endpoint asal / udah dicoba duluan dilewati.
async function runClones(endpoint, requiredTier, givenValues, request, triedEndpoint = null) {
  const settingMap = await readEndpointSettings();
  const extraFallbacks = (EXTRA_FALLBACK_PATHS[endpoint.path] || []).map((fallbackPath) => loadedEndpoints.find((loadedEndpoint) => loadedEndpoint.path === fallbackPath)).filter(Boolean);
  for (const cloneEndpoint of [...(cloneGroups.get(readCloneKey(endpoint)) || []), ...extraFallbacks]) {
    if (cloneEndpoint === endpoint || cloneEndpoint === triedEndpoint) continue;
    if (!isUsableClone(cloneEndpoint, requiredTier, settingMap)) continue;
    const cloneValues = mapValuesForClone(givenValues, cloneEndpoint);
    if (!cloneValues) continue;
    try {
      return { found: true, result: await cloneEndpoint.run({ values: cloneValues, request, cdn: cdnUploadService }) };
    } catch (cloneError) {
      console.error(`Clone ${cloneEndpoint.path} juga gagal:`, (cloneError && cloneError.code) || (cloneError && cloneError.message) || cloneError);
    }
  }
  return { found: false };
}

function makeEndpointHandler(endpoint) {
  return async function handleEndpoint(request, response) {
    const settingRow = (await readEndpointSettings()).get(endpoint.path);
    if (settingRow && settingRow.deleted) {
      return response.status(404).json({ status: false, creator: settings.creatorName, message: 'Endpoint ini udah dihapus.' });
    }
    const requiredTier = readRequiredTier(endpoint, settingRow);
    if (requiredTier) {
      let accessProblem;
      try {
        accessProblem = await checkPremiumAccess(request, response, requiredTier);
      } catch {
        accessProblem = { statusCode: 503, message: 'Cek akses gagal. Coba lagi sebentar ya.' };
      }
      if (accessProblem) return response.status(accessProblem.statusCode).json({ status: false, creator: settings.creatorName, message: accessProblem.message });
    }
    const givenValues = endpoint.method === 'POST' ? { ...request.query, ...(request.body || {}) } : { ...request.query };
    delete givenValues.apikey;
    const missingParameters = endpoint.parameters
      .filter((parameter) => parameter.required && (givenValues[parameter.name] === undefined || givenValues[parameter.name] === ''))
      .map((parameter) => parameter.name);
    if (missingParameters.length) {
      return response.status(400).json({ status: false, creator: settings.creatorName, message: `Parameter wajib belum diisi: ${missingParameters.join(', ')}` });
    }
    // Dinonic sumber utama: kalau fitur ini juga ada di Dinonic, coba Dinonic dulu.
    // Gagal -> lanjut ke endpoint yang dipanggil & cadangan lainnya seperti biasa.
    const dinonicEndpoint = await findDinonicLead(endpoint, requiredTier);
    const dinonicValues = dinonicEndpoint && mapValuesForClone(givenValues, dinonicEndpoint);
    if (dinonicValues) {
      try {
        const dinonicResult = await dinonicEndpoint.run({ values: dinonicValues, request, cdn: cdnUploadService });
        return response.json({ status: true, creator: settings.creatorName, result: dinonicResult });
      } catch (dinonicError) {
        console.error(`Dinonic ${dinonicEndpoint.path} gagal, lanjut ke ${endpoint.path}:`, (dinonicError && dinonicError.message) || dinonicError);
        await healthService.recordUserError(dinonicEndpoint.path, dinonicError);
      }
    }
    try {
      const endpointResult = await endpoint.run({ values: givenValues, request, cdn: cdnUploadService });
      response.json({ status: true, creator: settings.creatorName, result: endpointResult });
    } catch (error) {
      console.error(`Endpoint ${endpoint.path} gagal:`, (error && error.code) || (error && error.message) || error);
      if (isSourceProblem(error) && !response.headersSent) {
        const cloneAnswer = await runClones(endpoint, requiredTier, givenValues, request, dinonicValues ? dinonicEndpoint : null);
        if (cloneAnswer.found) return response.json({ status: true, creator: settings.creatorName, result: cloneAnswer.result });
      }
      await healthService.recordUserError(endpoint.path, error);
      let statusCode = Number(error && error.statusCode) || 500;
      let publicMessage = (error && error.publicMessage) || 'Endpoint lagi error. Coba lagi nanti ya.';
      // masalah di sumber (mati, ditolak, kelamaan, kebanyakan request): jawab singkat aja, jangan bocorin detail sumbernya.
      // 400 (input salah) & 404 (nggak ketemu) pesannya tetap dikasih ke user. Detail aslinya ada di Panel → Kesehatan API.
      if (statusCode >= 500 || [401, 403, 408, 429].includes(statusCode)) {
        statusCode = 503;
        publicMessage = 'Endpoint ini lagi nggak tersedia. Coba lagi nanti ya.';
      }
      if (!response.headersSent) response.status(statusCode).json({ status: false, creator: settings.creatorName, message: publicMessage });
    }
  };
}

function registerEndpoint(app, endpoint, fileName, usedPaths) {
  const problem = readEndpointProblem(endpoint);
  if (problem) { console.error(`plugin/${fileName} dilewati: ${problem}`); return; }
  if (usedPaths.has(endpoint.path)) { console.error(`plugin/${fileName} dilewati: path ${endpoint.path} sudah dipakai`); return; }
  endpoint.method = String(endpoint.method || 'GET').toUpperCase();
  endpoint.parameters = Array.isArray(endpoint.parameters) ? endpoint.parameters : [];
  // premium: true = PREMIUM ke atas, atau langsung nama rank minimalnya
  endpoint.requiredTier = endpoint.premium === true ? 'PREMIUM' : (endpoint.premium || null);
  usedPaths.add(endpoint.path);
  loadedEndpoints.push(endpoint);
  addToCloneGroup(endpoint);
  if (endpoint.method === 'POST') app.post(endpoint.path, makeEndpointHandler(endpoint));
  else app.get(endpoint.path, makeEndpointHandler(endpoint));
}

// scan semua .js di folder & subfolder, balikin path relatif dari PLUGIN_FOLDER
function scanPluginFiles(folder, prefix = '') {
  const files = [];
  for (const entry of fs.readdirSync(folder, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    if (entry.isDirectory()) {
      files.push(...scanPluginFiles(path.join(folder, entry.name), prefix + entry.name + '/'));
    } else if (entry.name.endsWith('.js')) {
      files.push({ relativePath: prefix + entry.name, absolutePath: path.join(folder, entry.name) });
    }
  }
  return files;
}

function loadEndpoints(app) {
  if (!fs.existsSync(PLUGIN_FOLDER)) return loadedEndpoints;
  const usedPaths = new Set();
  for (const pluginFile of scanPluginFiles(PLUGIN_FOLDER)) {
    let exported;
    try {
      exported = require(pluginFile.absolutePath);
    } catch (error) {
      console.error(`plugin/${pluginFile.relativePath} gagal dimuat:`, error.message);
      continue;
    }
    // 1 file bisa export 1 endpoint (object) atau banyak (array)
    const endpoints = Array.isArray(exported) ? exported : [exported];
    for (const endpoint of endpoints) registerEndpoint(app, endpoint, pluginFile.relativePath, usedPaths);
  }
  return loadedEndpoints;
}

// buat Docs: yang disembunyiin & dihapus nggak ikut, clone juga (cuma yang utama per fitur yang tampil)
// urutan A-Z: kategori dulu, terus nama endpoint di dalamnya
function compareByCategoryAndName(firstEndpoint, secondEndpoint) {
  return firstEndpoint.category.localeCompare(secondEndpoint.category, 'id', { sensitivity: 'base' })
    || firstEndpoint.name.localeCompare(secondEndpoint.name, 'id', { sensitivity: 'base' });
}

// endpoint kyzz yang butuh apikey premium di kyzz, padahal apikey kita belum sampai.
// Path kyzz = path endpoint tanpa akhiran -v2 (akhiran itu cuma dipake kalau path-nya bentrok).
function isLockedAtSource(endpoint, kyzzAccess) {
  return endpoint.source === 'kyzz' && !isKyzzPathOpen(endpoint.path.replace(/-v2$/, ''), kyzzAccess);
}

async function listEndpoints() {
  const settingMap = await readEndpointSettings();
  const kyzzAccess = await readKyzzAccess();
  const visibleEndpoints = new Set(loadedEndpoints
    .filter((endpoint) => !settingMap.get(endpoint.path)?.hidden && !settingMap.get(endpoint.path)?.deleted
      && !isLockedAtSource(endpoint, kyzzAccess)));
  // yang tampil di Docs 1 per fitur: path lama (bukan dinonic) didahulukan biar path yang udah dipakai user nggak berubah.
  // Dinonic tetap dicoba duluan pas request (lihat findDinonicLead).
  const isShownEndpoint = (endpoint) => {
    const visibleClones = cloneGroups.get(readCloneKey(endpoint)).filter((cloneEndpoint) => visibleEndpoints.has(cloneEndpoint));
    return (visibleClones.find((cloneEndpoint) => cloneEndpoint.source !== 'dinonic') || visibleClones[0]) === endpoint;
  };
  return loadedEndpoints
    .filter((endpoint) => visibleEndpoints.has(endpoint) && isShownEndpoint(endpoint))
    .map((endpoint) => describeEndpoint(endpoint, settingMap.get(endpoint.path)))
    .sort(compareByCategoryAndName);
}

// buat Dev Panel: semua endpoint, lengkap sama isi file & setelan Panel-nya
async function listEndpointsForPanel() {
  const settingMap = await readEndpointSettings(true);
  const kyzzAccess = await readKyzzAccess();
  return loadedEndpoints.map((endpoint) => {
    const settingRow = settingMap.get(endpoint.path);
    return {
      ...describeEndpoint(endpoint, settingRow),
      fileName: endpoint.name,
      fileCategory: CATEGORY_MERGES[endpoint.category] || endpoint.category || 'Lainnya',
      fileDescription: endpoint.description || '',
      fileRequiredTier: endpoint.requiredTier,
      customName: (settingRow && settingRow.custom_name) || '',
      customCategory: (settingRow && settingRow.custom_category) || '',
      customDescription: (settingRow && settingRow.custom_description) || '',
      customRequiredTier: (settingRow && settingRow.required_tier) || '',
      hidden: Boolean(settingRow && settingRow.hidden),
      deleted: Boolean(settingRow && settingRow.deleted),
      lockedAtSource: isLockedAtSource(endpoint, kyzzAccess),
      source: endpoint.source || 'local'
    };
  }).sort(compareByCategoryAndName);
}

function readEndpointSettingProblem(settingInput) {
  if (!loadedEndpoints.some((endpoint) => endpoint.path === settingInput.path)) return 'Endpoint-nya nggak ketemu.';
  if (String(settingInput.name || '').trim().length > 60) return 'Nama maksimal 60 huruf.';
  if (String(settingInput.category || '').trim().length > 30) return 'Kategori maksimal 30 huruf.';
  if (String(settingInput.description || '').trim().length > 300) return 'Deskripsi maksimal 300 huruf.';
  if (settingInput.requiredTier && !ENDPOINT_TIERS.includes(settingInput.requiredTier)) return 'Plan-nya nggak dikenal.';
  return '';
}

// simpan edit dari Panel. Kolom kosong = ikut file.
async function saveEndpointSetting(settingInput) {
  await query(
    `INSERT INTO endpoint_settings (path, custom_name, custom_description, custom_category, required_tier, updated_at)
     VALUES ($1, NULLIF($2, ''), NULLIF($3, ''), NULLIF($4, ''), NULLIF($5, ''), NOW())
     ON CONFLICT (path) DO UPDATE SET custom_name = EXCLUDED.custom_name, custom_description = EXCLUDED.custom_description,
            custom_category = EXCLUDED.custom_category, required_tier = EXCLUDED.required_tier, updated_at = NOW()`,
    [settingInput.path, String(settingInput.name || '').trim(), String(settingInput.description || '').trim(),
      String(settingInput.category || '').trim(), settingInput.requiredTier || '']
  );
  await readEndpointSettings(true);
}

// flagName: 'hidden' atau 'deleted'
async function saveEndpointFlag(endpointPath, flagName, flagValue) {
  if (!['hidden', 'deleted'].includes(flagName)) throw new Error('flag nggak dikenal');
  await query(
    `INSERT INTO endpoint_settings (path, ${flagName}, updated_at) VALUES ($1, $2, NOW())
     ON CONFLICT (path) DO UPDATE SET ${flagName} = EXCLUDED.${flagName}, updated_at = NOW()`,
    [endpointPath, flagValue === true]
  );
  await readEndpointSettings(true);
}

// balikin endpoint ke isi file (edit, plan, sembunyi, hapus ilang semua)
async function resetEndpointSetting(endpointPath) {
  await query('DELETE FROM endpoint_settings WHERE path = $1', [endpointPath]);
  await readEndpointSettings(true);
}

// buat cek kesehatan: semua endpoint kecuali yang dihapus
async function listEndpointsForHealth() {
  const settingMap = await readEndpointSettings();
  return loadedEndpoints.filter((endpoint) => !(settingMap.get(endpoint.path) && settingMap.get(endpoint.path).deleted));
}

function hasEndpoint(endpointPath) {
  return loadedEndpoints.some((endpoint) => endpoint.path === endpointPath);
}

function isEndpointPath(requestPath) {
  return loadedEndpoints.some((endpoint) => endpoint.path === requestPath);
}

module.exports = {
  loadEndpoints, listEndpoints, isEndpointPath, listEndpointsForPanel, listEndpointsForHealth, hasEndpoint,
  readEndpointSettingProblem, saveEndpointSetting, saveEndpointFlag, resetEndpointSetting
};
