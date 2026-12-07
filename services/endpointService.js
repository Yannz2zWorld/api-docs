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
const { loadAccount } = require('../lib/session');
const { query } = require('../lib/db');

const PLUGIN_FOLDER = path.join(__dirname, '..', 'plugin');
const loadedEndpoints = [];
// setelan dari Dev Panel di-cache sebentar, biar tiap request nggak nanya database
const SETTINGS_CACHE_MS = 15000;
const ENDPOINT_TIERS = ['FREE', ...premiumService.PACKAGE_TIERS];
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
    category: (settingRow && settingRow.custom_category) || endpoint.category || 'Lainnya',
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
  if (givenKey) {
    const keyOwner = await apiKeyService.findKeyOwner(givenKey);
    if (!keyOwner || keyOwner.userStatus !== 'active') return { statusCode: 401, message: 'API key-nya salah atau udah nggak berlaku.' };
    userId = keyOwner.userId;
    premiumState = premiumService.readPremiumState({
      email: keyOwner.email, tier: keyOwner.tier, tier_expires_at: keyOwner.tierExpiresAt, permanent_tier: keyOwner.permanentTier
    });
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
  const stillHasQuota = await premiumService.useDailyRequest(userId, premiumState.dailyRequestLimit);
  if (!stillHasQuota) {
    return { statusCode: 429, message: `Jatah ${premiumState.dailyRequestLimit.toLocaleString('id-ID')} request hari ini udah habis. Reset jam 00.00 WIB, atau naik rank di /price.` };
  }
  return null;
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
    try {
      const endpointResult = await endpoint.run({ values: givenValues, request, cdn: cdnUploadService });
      response.json({ status: true, creator: settings.creatorName, result: endpointResult });
    } catch (error) {
      console.error(`Endpoint ${endpoint.path} gagal:`, (error && error.code) || (error && error.message) || error);
      const statusCode = Number(error && error.statusCode) || 500;
      const publicMessage = (error && error.publicMessage) || 'Endpoint lagi error. Coba lagi nanti ya.';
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

// buat Docs: yang disembunyiin & dihapus nggak ikut
async function listEndpoints() {
  const settingMap = await readEndpointSettings();
  return loadedEndpoints
    .filter((endpoint) => !settingMap.get(endpoint.path)?.hidden && !settingMap.get(endpoint.path)?.deleted)
    .map((endpoint) => describeEndpoint(endpoint, settingMap.get(endpoint.path)));
}

// buat Dev Panel: semua endpoint, lengkap sama isi file & setelan Panel-nya
async function listEndpointsForPanel() {
  const settingMap = await readEndpointSettings(true);
  return loadedEndpoints.map((endpoint) => {
    const settingRow = settingMap.get(endpoint.path);
    return {
      ...describeEndpoint(endpoint, settingRow),
      fileName: endpoint.name,
      fileCategory: endpoint.category || 'Lainnya',
      fileDescription: endpoint.description || '',
      fileRequiredTier: endpoint.requiredTier,
      customName: (settingRow && settingRow.custom_name) || '',
      customCategory: (settingRow && settingRow.custom_category) || '',
      customDescription: (settingRow && settingRow.custom_description) || '',
      customRequiredTier: (settingRow && settingRow.required_tier) || '',
      hidden: Boolean(settingRow && settingRow.hidden),
      deleted: Boolean(settingRow && settingRow.deleted),
      source: endpoint.source || 'local'
    };
  });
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

function hasEndpoint(endpointPath) {
  return loadedEndpoints.some((endpoint) => endpoint.path === endpointPath);
}

function isEndpointPath(requestPath) {
  return loadedEndpoints.some((endpoint) => endpoint.path === requestPath);
}

module.exports = {
  loadEndpoints, listEndpoints, isEndpointPath, listEndpointsForPanel, hasEndpoint,
  readEndpointSettingProblem, saveEndpointSetting, saveEndpointFlag, resetEndpointSetting
};
