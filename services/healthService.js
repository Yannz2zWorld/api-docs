'use strict';
// Kesehatan endpoint buat Dev Panel (tab "Kesehatan API"), disimpan di tabel endpoint_health.
// - Cek aktif: tiap 12 jam (cron Vercel) + tombol "Cek sekarang" di Panel. Cuma sumber yang nggak berkuota
//   (lokal, nexray, theresav, pitucode), cuma GET, dan cuma yang parameter wajibnya bisa diisi contoh.
//   kyzz nggak ikut dicek karena apikey gratisnya cuma 100 request/hari.
// - Cek pasif: error asli dari user dicatat buat semua endpoint, termasuk kyzz.
const { query } = require('../lib/db');

// dinonic dilewati biar jatah harian apikey-nya nggak kepakai buat cek
const SKIPPED_SOURCES = ['kyzz', 'dinonic'];
const CHECK_TIMEOUT_MS = 15000;
// sedikit-sedikit + ada jeda, biar sumber (nexray) nggak nolak karena kebanyakan request (429/403)
const CHECK_CONCURRENCY = 2;
const GROUP_PAUSE_MS = 1500;
// 1 batch maksimal segini lama, biar function Vercel nggak kena batas waktu. Sisanya lanjut di batch berikutnya.
const BATCH_TIME_BUDGET_MS = 40000;
const MESSAGE_MAX_LENGTH = 300;
// isi parameter wajib yang nggak punya contoh di file plugin
const SAMPLE_VALUES = {
  text: 'halo', text1: 'halo', text2: 'dunia', q: 'naruto', query: 'naruto', prompt: 'kucing lucu',
  name: 'yann', nama: 'yann', title: 'halo', pesan: 'halo', username: 'jokowi', nickname: 'yann'
};

// CDN palsu: pas dites, file hasil endpoint nggak beneran di-upload
const testCdn = {
  isConfigured: () => true,
  uploadBuffer: async (fileBuffer, fileName, mimeType) => ({ url: 'tes-cdn', name: fileName, type: mimeType, size: fileBuffer.length }),
  uploadFromLink: async (fileLink, fileName) => ({ url: fileLink, name: fileName })
};

function isMissingTable(error) {
  return error && error.code === '42P01';
}

// isi parameter buat tes. null = ada parameter wajib yang nggak bisa diisi.
function readTestValues(endpoint) {
  const testValues = {};
  for (const parameter of endpoint.parameters) {
    if (parameter.example !== undefined && parameter.example !== '') testValues[parameter.name] = String(parameter.example);
    else if (parameter.required && SAMPLE_VALUES[parameter.name]) testValues[parameter.name] = SAMPLE_VALUES[parameter.name];
    else if (parameter.required) return null;
  }
  return testValues;
}

function isTestable(endpoint) {
  return endpoint.method === 'GET' && !SKIPPED_SOURCES.includes(endpoint.source) && readTestValues(endpoint) !== null;
}

// kode + pesan asli error (buat Panel aja, user nggak lihat ini)
function readErrorDetail(error) {
  const detailParts = [];
  for (const detailText of [error && error.code, error && error.message, error && error.publicMessage]) {
    if (detailText && !detailParts.includes(String(detailText))) detailParts.push(String(detailText));
  }
  return (detailParts.join(' | ') || String(error)).slice(0, MESSAGE_MAX_LENGTH);
}

async function checkEndpoint(endpoint) {
  const startedAt = Date.now();
  let timeoutTimer;
  try {
    const timeoutPromise = new Promise((resolve, reject) => {
      timeoutTimer = setTimeout(() => reject(Object.assign(new Error('Kelamaan jawab (lebih dari 15 detik)'), { statusCode: 408 })), CHECK_TIMEOUT_MS);
    });
    await Promise.race([endpoint.run({ values: readTestValues(endpoint), request: null, cdn: testCdn }), timeoutPromise]);
    return { path: endpoint.path, status: 'ok', code: 200, message: null, ms: Date.now() - startedAt };
  } catch (error) {
    return { path: endpoint.path, status: 'error', code: Number(error && error.statusCode) || 500, message: readErrorDetail(error), ms: Date.now() - startedAt };
  } finally {
    clearTimeout(timeoutTimer);
  }
}

async function saveCheckResult(checkResult) {
  await query(
    `INSERT INTO endpoint_health (path, check_status, check_code, check_message, check_ms, checked_at)
     VALUES ($1, $2, $3, $4, $5, NOW())
     ON CONFLICT (path) DO UPDATE SET check_status = $2, check_code = $3, check_message = $4, check_ms = $5, checked_at = NOW()`,
    [checkResult.path, checkResult.status, checkResult.code, checkResult.message, checkResult.ms]
  );
  if (checkResult.status === 'error') {
    await query(
      `UPDATE endpoint_health SET last_error_code = $2, last_error_message = $3, last_error_from = 'cek', last_error_at = NOW() WHERE path = $1`,
      [checkResult.path, checkResult.code, checkResult.message]
    );
  }
}

// 1 batch: endpoint yang belum dicek sejak runStartedAt, yang paling lama nggak dicek duluan.
// Balikin { checked, remaining }. remaining 0 = putaran cek udah selesai.
async function runCheckBatch(endpoints, runStartedAt) {
  const batchStartedAt = Date.now();
  const healthRows = await query('SELECT path, checked_at FROM endpoint_health');
  const checkedAtByPath = new Map(healthRows.map((healthRow) => [healthRow.path, healthRow.checked_at ? new Date(healthRow.checked_at).getTime() : 0]));
  const waitingEndpoints = endpoints
    .filter((endpoint) => isTestable(endpoint) && (checkedAtByPath.get(endpoint.path) || 0) < runStartedAt)
    .sort((firstEndpoint, secondEndpoint) => (checkedAtByPath.get(firstEndpoint.path) || 0) - (checkedAtByPath.get(secondEndpoint.path) || 0));
  let checkedCount = 0;
  while (checkedCount < waitingEndpoints.length && Date.now() - batchStartedAt < BATCH_TIME_BUDGET_MS) {
    const endpointGroup = waitingEndpoints.slice(checkedCount, checkedCount + CHECK_CONCURRENCY);
    const groupResults = await Promise.all(endpointGroup.map(checkEndpoint));
    for (const checkResult of groupResults) await saveCheckResult(checkResult);
    checkedCount += endpointGroup.length;
    if (checkedCount < waitingEndpoints.length) await new Promise((resolve) => setTimeout(resolve, GROUP_PAUSE_MS));
  }
  return { checked: checkedCount, remaining: waitingEndpoints.length - checkedCount };
}

// error asli dari user. Error karena input user salah (400) nggak dicatat.
async function recordUserError(endpointPath, error) {
  const statusCode = Number(error && error.statusCode) || 500;
  if (statusCode === 400) return;
  try {
    await query(
      `INSERT INTO endpoint_health (path, last_error_code, last_error_message, last_error_from, last_error_at, user_error_count)
       VALUES ($1, $2, $3, 'user', NOW(), 1)
       ON CONFLICT (path) DO UPDATE SET last_error_code = $2, last_error_message = $3, last_error_from = 'user',
         last_error_at = NOW(), user_error_count = endpoint_health.user_error_count + 1`,
      [endpointPath, statusCode, readErrorDetail(error)]
    );
  } catch (saveError) {
    if (!isMissingTable(saveError)) console.error('Catat error endpoint gagal:', saveError.code);
  }
}

// ringkasan + daftar per endpoint buat Panel
async function readHealthReport(endpoints) {
  const healthRows = await query('SELECT * FROM endpoint_health');
  const healthByPath = new Map(healthRows.map((healthRow) => [healthRow.path, healthRow]));
  const summary = { ok: 0, error: 0, notTested: 0, userErrors: 0 };
  const endpointRows = [];
  let lastCheckedAt = null;
  for (const endpoint of endpoints) {
    const healthRow = healthByPath.get(endpoint.path) || {};
    const testable = isTestable(endpoint);
    if (!testable || !healthRow.check_status) summary.notTested += 1;
    else summary[healthRow.check_status] += 1;
    if (healthRow.last_error_from === 'user') summary.userErrors += 1;
    if (healthRow.checked_at && (!lastCheckedAt || healthRow.checked_at > lastCheckedAt)) lastCheckedAt = healthRow.checked_at;
    endpointRows.push({
      path: endpoint.path,
      name: endpoint.name,
      source: endpoint.source || 'local',
      testable,
      checkStatus: testable ? healthRow.check_status || null : null,
      checkCode: healthRow.check_code || null,
      checkMessage: healthRow.check_message || null,
      checkMs: healthRow.check_ms || null,
      checkedAt: healthRow.checked_at || null,
      lastErrorCode: healthRow.last_error_code || null,
      lastErrorMessage: healthRow.last_error_message || null,
      lastErrorFrom: healthRow.last_error_from || null,
      lastErrorAt: healthRow.last_error_at || null,
      userErrorCount: healthRow.user_error_count || 0
    });
  }
  return { summary, lastCheckedAt, endpoints: endpointRows };
}

module.exports = { runCheckBatch, recordUserError, readHealthReport, isMissingTable };
