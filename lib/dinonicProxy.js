'use strict';
// Helper proxy ke api.dinonic.web.id, sumber utama. Dipake semua plugin yang source-nya 'dinonic'.
// Apikey diambil dari env DINONIC_API_KEY, jangan ditulis di kode.
// Semua gagal dari dinonic ditandai tryOtherSource, jadi request otomatis lanjut ke sumber cadangan (nexray, theresav, kyzz, ...).
const { hideSourceLinks, makeMultipartBody, readFileExtension } = require('./kyzzProxy');

const DINONIC_BASE = 'https://api.dinonic.web.id';
const DINONIC_TIMEOUT_MS = 55000;
const DINONIC_LINK_PATTERN = /^https?:\/\/[^/]*dinonic\.web\.id\//i;
const UNAVAILABLE_MESSAGE = 'Endpoint ini lagi nggak tersedia. Coba lagi nanti ya.';
// kena batas dinonic (429): dinonic dilewati biar request langsung ke cadangan.
// batas per menit -> 1 menit. Kuota harian habis -> sampai jam 00:00 WIB.
const PAUSE_AFTER_LIMIT_MS = 60 * 1000;
const DAILY_LIMIT_PATTERN = /harian|hari ini|per hari|daily|per day|kuota|quota/i;
const WIB_OFFSET_MS = 7 * 60 * 60 * 1000;
let pausedUntil = 0;

function readNextMidnightWib() {
  const wibNow = new Date(Date.now() + WIB_OFFSET_MS);
  return Date.UTC(wibNow.getUTCFullYear(), wibNow.getUTCMonth(), wibNow.getUTCDate() + 1) - WIB_OFFSET_MS;
}

function makeUpstreamError(statusCode, publicMessage, logMessage) {
  const error = new Error(logMessage || 'Upstream gagal');
  error.statusCode = statusCode;
  error.publicMessage = publicMessage;
  error.tryOtherSource = true;
  return error;
}

function readUpstreamMessage(upstreamJson) {
  if (!upstreamJson) return '';
  return String(upstreamJson.message || upstreamJson.error || upstreamJson.msg || '');
}

async function proxyDinonic(dinonicPath, method, values, cdn, fileFields = []) {
  const apiKey = process.env.DINONIC_API_KEY;
  if (!apiKey) throw makeUpstreamError(503, UNAVAILABLE_MESSAGE, 'DINONIC_API_KEY belum diisi');
  if (Date.now() < pausedUntil) throw makeUpstreamError(503, UNAVAILABLE_MESSAGE, 'dinonic lagi dijeda (kena batas)');
  const requestUrl = new URL(DINONIC_BASE + dinonicPath);
  requestUrl.searchParams.set('apikey', apiKey);
  const fetchOptions = { method, headers: { 'User-Agent': 'YannzApi/1.0' }, signal: AbortSignal.timeout(DINONIC_TIMEOUT_MS) };
  if (method === 'GET') {
    for (const [parameterName, parameterValue] of Object.entries(values)) requestUrl.searchParams.set(parameterName, parameterValue);
  } else if (fileFields.length) {
    fetchOptions.body = await makeMultipartBody(values, fileFields);
  } else {
    fetchOptions.headers['Content-Type'] = 'application/json';
    fetchOptions.body = JSON.stringify(values);
  }

  let upstreamResponse;
  try {
    upstreamResponse = await fetch(requestUrl.toString(), fetchOptions);
  } catch {
    throw makeUpstreamError(504, 'Endpoint kelamaan jawab. Coba lagi nanti ya.', 'dinonic nggak jawab (timeout / koneksi)');
  }
  const contentType = upstreamResponse.headers.get('content-type') || '';

  // hasil file langsung (gambar, video, audio, dll) -> upload ke CDN sendiri
  if (upstreamResponse.ok && !contentType.includes('application/json')) {
    const fileBuffer = Buffer.from(await upstreamResponse.arrayBuffer());
    const uploaded = await cdn.uploadBuffer(fileBuffer, `dn_${Date.now()}.${readFileExtension(contentType)}`, contentType.split(';')[0].trim());
    return { url: uploaded.url, type: uploaded.type, size: uploaded.size };
  }

  const upstreamJson = await upstreamResponse.json().catch(() => null);
  const upstreamMessage = readUpstreamMessage(upstreamJson);
  if (upstreamResponse.status === 429 || (!upstreamResponse.ok && DAILY_LIMIT_PATTERN.test(upstreamMessage))) {
    pausedUntil = DAILY_LIMIT_PATTERN.test(upstreamMessage) ? readNextMidnightWib() : Date.now() + PAUSE_AFTER_LIMIT_MS;
  }
  if (!upstreamResponse.ok || !upstreamJson) {
    const statusCode = upstreamResponse.status >= 500 || !upstreamResponse.status ? 502 : upstreamResponse.status;
    // pesan 400 (input salah) boleh dilihat user, sisanya pesan umum. Pesan asli ada di Panel → Kesehatan API.
    const publicMessage = statusCode === 400 && upstreamMessage ? upstreamMessage : UNAVAILABLE_MESSAGE;
    throw makeUpstreamError(statusCode, publicMessage, `dinonic jawab ${upstreamResponse.status}${upstreamMessage ? ': ' + upstreamMessage : ''}`);
  }
  if (upstreamJson.status === false || upstreamJson.success === false) {
    throw makeUpstreamError(400, upstreamMessage || 'Request gagal.', `dinonic jawab status false${upstreamMessage ? ': ' + upstreamMessage : ''}`);
  }
  // dinonic kadang naruh data di "result", kadang langsung di luar (contoh: { type, query, count, result })
  const { creator, status, success, message, ...dataFields } = upstreamJson;
  const fieldNames = Object.keys(dataFields);
  const result = fieldNames.length === 1 && ['result', 'data'].includes(fieldNames[0]) ? dataFields[fieldNames[0]] : dataFields;
  return hideSourceLinks(result, cdn, DINONIC_LINK_PATTERN);
}

module.exports = { proxyDinonic };
