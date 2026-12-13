'use strict';
// Helper proxy ke api.kyzzz.xyz. Dipake semua plugin yang source-nya 'kyzz'.
// Apikey diambil dari env KYZZ_API_KEY, jangan ditulis di kode.
const KYZZ_BASE = 'https://api.kyzzz.xyz';
const KYZZ_TIMEOUT_MS = 55000;
const UNAVAILABLE_MESSAGE = 'Endpoint ini lagi nggak tersedia. Coba lagi nanti ya.';

function makeUpstreamError(statusCode, publicMessage) {
  const error = new Error('Upstream gagal');
  error.statusCode = statusCode;
  error.publicMessage = publicMessage;
  return error;
}

function readFileExtension(contentType) {
  const mimeType = contentType.split(';')[0].trim();
  const knownExtensions = {
    'image/png': 'png', 'image/jpeg': 'jpg', 'image/gif': 'gif', 'image/webp': 'webp',
    'video/mp4': 'mp4', 'video/webm': 'webm', 'audio/mpeg': 'mp3', 'audio/mp4': 'm4a',
    'audio/ogg': 'ogg', 'audio/wav': 'wav', 'application/pdf': 'pdf', 'application/zip': 'zip',
    'application/vnd.android.package-archive': 'apk'
  };
  return knownExtensions[mimeType] || 'bin';
}

// link media dari domain sumber (default kyzzz) di-upload ulang ke CDN sendiri biar sumbernya nggak kelihatan.
// Dipakai juga sama dinonicProxy dengan pola domain dinonic.
const KYZZ_LINK_PATTERN = /^https?:\/\/[^/]*kyzzz?\.xyz\//i;
async function hideSourceLinks(resultValue, cdn, sourceLinkPattern = KYZZ_LINK_PATTERN) {
  if (typeof resultValue === 'string') {
    if (!sourceLinkPattern.test(resultValue)) return resultValue;
    try {
      const sourceResponse = await fetch(resultValue, { signal: AbortSignal.timeout(60000) });
      const contentType = sourceResponse.headers.get('content-type') || '';
      if (!sourceResponse.ok) return resultValue;
      // halaman web / JSON (bukan file) nggak di-upload, dibuang aja biar link sumbernya nggak kelihatan
      if (/text\/html|application\/json/i.test(contentType)) return null;
      const fileBuffer = Buffer.from(await sourceResponse.arrayBuffer());
      const uploaded = await cdn.uploadBuffer(fileBuffer, `kz_${Date.now()}.${readFileExtension(contentType)}`, contentType.split(';')[0].trim() || undefined);
      return uploaded.url;
    } catch {
      return resultValue;
    }
  }
  if (Array.isArray(resultValue)) {
    const cleanList = [];
    for (const listItem of resultValue) cleanList.push(await hideSourceLinks(listItem, cdn, sourceLinkPattern));
    return cleanList;
  }
  if (resultValue && typeof resultValue === 'object') {
    delete resultValue.creator; delete resultValue.author; delete resultValue.status; delete resultValue.ok;
    for (const fieldName of Object.keys(resultValue)) resultValue[fieldName] = await hideSourceLinks(resultValue[fieldName], cdn, sourceLinkPattern);
  }
  return resultValue;
}

// fileFields = nama field yang aslinya upload file. User ngisi link, di sini didownload terus dikirim sebagai file.
async function makeMultipartBody(values, fileFields) {
  const formData = new FormData();
  for (const [fieldName, fieldValue] of Object.entries(values)) {
    if (!fileFields.includes(fieldName)) {
      formData.append(fieldName, fieldValue);
      continue;
    }
    const sourceResponse = await fetch(fieldValue, { signal: AbortSignal.timeout(30000) }).catch(() => null);
    if (!sourceResponse || !sourceResponse.ok) throw makeUpstreamError(400, `Link di parameter ${fieldName} nggak bisa diambil.`);
    const contentType = sourceResponse.headers.get('content-type') || 'application/octet-stream';
    const fileBuffer = Buffer.from(await sourceResponse.arrayBuffer());
    formData.append(fieldName, new Blob([fileBuffer], { type: contentType }), `${fieldName}.${readFileExtension(contentType)}`);
  }
  return formData;
}

// konten seksual anak nggak dilayani: di path, di permintaan, maupun di hasil
const BLOCKED_ADULT_PATTERN = /loli|shota/i;

function isAdultPath(kyzzPath) {
  return /^\/api\/(nsfw|anime-hen)\//.test(kyzzPath);
}

function removeBlockedItems(resultValue) {
  if (Array.isArray(resultValue)) {
    return resultValue.filter((listItem) => !BLOCKED_ADULT_PATTERN.test(JSON.stringify(listItem))).map(removeBlockedItems);
  }
  if (resultValue && typeof resultValue === 'object') {
    for (const fieldName of Object.keys(resultValue)) resultValue[fieldName] = removeBlockedItems(resultValue[fieldName]);
  }
  return resultValue;
}

// ---------- Akses apikey kyzz ----------
// Sebagian endpoint kyzz butuh apikey premium/vip di kyzz. Role apikey kita & daftar tier endpoint-nya
// dicek tiap 30 menit. Selama role belum cukup, endpoint itu disembunyiin dari Docs & ditolak,
// begitu apikey-nya naik, otomatis kebuka lagi.
const ACCESS_CHECK_MS = 30 * 60 * 1000;
const ACCESS_RETRY_MS = 5 * 60 * 1000;
const KYZZ_ROLES = ['free', 'premium', 'vip'];
// { role, tiers } dari cek terakhir yang berhasil. null = belum pernah berhasil dicek.
let kyzzAccess = null;
let accessCheckedAt = 0;
let accessCheckPromise = null;

async function fetchKyzzJson(kyzzPath, apiKey) {
  const kyzzResponse = await fetch(KYZZ_BASE + kyzzPath, { headers: apiKey ? { 'x-api-key': apiKey } : {}, signal: AbortSignal.timeout(10000) });
  if (!kyzzResponse.ok) throw new Error(`${kyzzPath} jawab ${kyzzResponse.status}`);
  return kyzzResponse.json();
}

async function refreshKyzzAccess() {
  const apiKey = process.env.KYZZ_API_KEY;
  if (!apiKey) return kyzzAccess;
  try {
    const [profileJson, tierJson] = await Promise.all([fetchKyzzJson('/api/user/profile', apiKey), fetchKyzzJson('/api/endpoint-tiers')]);
    const profile = profileJson.result || profileJson.data || profileJson;
    kyzzAccess = { role: String(profile.role || 'free').toLowerCase(), tiers: tierJson.tiers || {} };
    accessCheckedAt = Date.now();
  } catch (error) {
    // kyzz lagi nggak bisa dicek: pakai hasil terakhir, coba lagi 5 menit lagi
    console.error('Cek akses kyzz gagal, pakai hasil terakhir:', error.message);
    accessCheckedAt = Date.now() - ACCESS_CHECK_MS + ACCESS_RETRY_MS;
  }
  return kyzzAccess;
}

async function readKyzzAccess() {
  if (Date.now() - accessCheckedAt < ACCESS_CHECK_MS) return kyzzAccess;
  if (!accessCheckPromise) accessCheckPromise = refreshKyzzAccess().finally(() => { accessCheckPromise = null; });
  return accessCheckPromise;
}

// bisa dipakai sama apikey kita sekarang? Kalau role belum ketahuan, dianggap bisa.
function isKyzzPathOpen(kyzzPath, access) {
  if (!access) return true;
  const requiredRole = access.tiers[kyzzPath];
  if (!requiredRole) return true;
  return KYZZ_ROLES.indexOf(access.role) >= KYZZ_ROLES.indexOf(String(requiredRole).toLowerCase());
}

// jatah harian apikey kyzz kita (buat Dev Panel): { role, dailyLimit, used, remaining, resetAt }
async function readKyzzQuota() {
  const apiKey = process.env.KYZZ_API_KEY;
  if (!apiKey) return null;
  const statsJson = await fetchKyzzJson('/api/user/stats', apiKey);
  const quota = statsJson.quota || {};
  return { role: statsJson.role, dailyLimit: quota.dailyLimit, used: quota.used, remaining: quota.remaining, resetAt: quota.resetAt };
}

async function proxyKyzz(kyzzPath, method, values, cdn, fileFields = []) {
  if (isAdultPath(kyzzPath) && (BLOCKED_ADULT_PATTERN.test(kyzzPath) || Object.values(values).some((givenValue) => BLOCKED_ADULT_PATTERN.test(String(givenValue))))) {
    throw makeUpstreamError(400, 'Pilihan itu nggak tersedia.');
  }
  const apiKey = process.env.KYZZ_API_KEY;
  if (!apiKey) throw makeUpstreamError(503, 'Endpoint ini belum siap. Coba lagi nanti ya.');
  if (!isKyzzPathOpen(kyzzPath, await readKyzzAccess())) throw makeUpstreamError(503, UNAVAILABLE_MESSAGE);
  const requestUrl = new URL(KYZZ_BASE + kyzzPath);
  const fetchOptions = { method, headers: { 'x-api-key': apiKey }, signal: AbortSignal.timeout(KYZZ_TIMEOUT_MS) };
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
    throw makeUpstreamError(504, 'Endpoint kelamaan jawab. Coba lagi nanti ya.');
  }
  const contentType = upstreamResponse.headers.get('content-type') || '';

  // hasil file langsung (gambar, video, audio, dll) -> upload ke CDN sendiri
  if (upstreamResponse.ok && !contentType.includes('application/json')) {
    const fileBuffer = Buffer.from(await upstreamResponse.arrayBuffer());
    const uploaded = await cdn.uploadBuffer(fileBuffer, `kz_${Date.now()}.${readFileExtension(contentType)}`, contentType.split(';')[0].trim());
    return { url: uploaded.url, type: uploaded.type, size: uploaded.size };
  }

  const upstreamJson = await upstreamResponse.json().catch(() => null);
  // apikey ditolak (role kurang / key bermasalah): jangan bocorin detailnya, cek ulang role di request berikutnya
  if (upstreamResponse.status === 401 || upstreamResponse.status === 403) {
    accessCheckedAt = 0;
    const accessError = makeUpstreamError(503, UNAVAILABLE_MESSAGE);
    accessError.message = `kyzz jawab ${upstreamResponse.status}: ${(upstreamJson && (upstreamJson.error || upstreamJson.message)) || 'apikey ditolak'}`;
    throw accessError;
  }
  if (!upstreamResponse.ok || !upstreamJson) {
    const upstreamMessage = upstreamJson && (upstreamJson.error || upstreamJson.message);
    throw makeUpstreamError(upstreamResponse.status >= 500 || !upstreamResponse.status ? 502 : upstreamResponse.status, upstreamMessage || 'Endpoint lagi error. Coba lagi nanti ya.');
  }
  if (upstreamJson.status === false || upstreamJson.ok === false) {
    throw makeUpstreamError(400, upstreamJson.error || upstreamJson.message || 'Request gagal.');
  }
  // kyzzz kadang naruh data di "result", kadang langsung di luar
  const result = upstreamJson.result !== undefined ? upstreamJson.result : upstreamJson.data !== undefined ? upstreamJson.data : upstreamJson;
  return hideSourceLinks(isAdultPath(kyzzPath) ? removeBlockedItems(result) : result, cdn);
}

// ---------- api-cloud.my.id ----------
// Dipake plugin yang sumber lamanya rusak. Apikey diambil dari env APICLOUD_API_KEY, jangan ditulis di kode.
const APICLOUD_BASE = 'https://api-cloud.my.id';
const APICLOUD_TIMEOUT_MS = 120000;

// hasil JSON -> isi result-nya. Hasil file (gambar dll) -> di-upload ke CDN sendiri.
async function proxyApicloud(apicloudPath, values, cdn) {
  const apiKey = process.env.APICLOUD_API_KEY;
  if (!apiKey) throw makeUpstreamError(503, 'Endpoint ini belum siap. Coba lagi nanti ya.');
  const requestUrl = new URL(APICLOUD_BASE + apicloudPath);
  for (const [parameterName, parameterValue] of Object.entries(values)) requestUrl.searchParams.set(parameterName, parameterValue);
  const upstreamResponse = await fetch(requestUrl.toString(), { headers: { 'x-api-key': apiKey }, signal: AbortSignal.timeout(APICLOUD_TIMEOUT_MS) });
  const contentType = upstreamResponse.headers.get('content-type') || '';

  if (upstreamResponse.ok && !contentType.includes('application/json')) {
    const fileBuffer = Buffer.from(await upstreamResponse.arrayBuffer());
    const fileExtension = contentType.includes('png') ? 'png' : contentType.includes('webp') ? 'webp' : contentType.includes('mp4') ? 'mp4' : contentType.includes('mpeg') ? 'mp3' : 'jpg';
    const uploaded = await cdn.uploadBuffer(fileBuffer, `ac_${Date.now()}.${fileExtension}`, contentType.split(';')[0].trim());
    return { url: uploaded.url, type: uploaded.type, size: uploaded.size };
  }

  const upstreamJson = await upstreamResponse.json().catch(() => null);
  if (!upstreamResponse.ok || !upstreamJson || upstreamJson.status === false) {
    const upstreamMessage = upstreamJson && (upstreamJson.error || upstreamJson.message);
    // 400 = input user salah, sisanya dianggap masalah sumber
    throw makeUpstreamError(upstreamResponse.status === 400 ? 400 : 502, upstreamMessage || 'Endpoint lagi error. Coba lagi nanti ya.');
  }
  const result = upstreamJson.result !== undefined ? upstreamJson.result : upstreamJson;
  if (result && typeof result === 'object' && !Array.isArray(result)) {
    delete result.creator; delete result.credit; delete result.quota; delete result.status;
  }
  return result;
}

// mp3 YouTube dari api-cloud (youtubev2 = file mp3 asli), di-upload ulang ke CDN biar linknya awet
async function readYoutubeAudio(youtubeUrl, cdn) {
  const result = await proxyApicloud('/downloader/youtubev2', { url: youtubeUrl, quality: '128' }, cdn);
  const audioLink = result && result.audio && result.audio.downloadUrl;
  if (!audioLink) throw makeUpstreamError(502, 'Endpoint lagi error. Coba lagi nanti ya.');
  let audioUrl = audioLink;
  let audioSize = null;
  try {
    const uploaded = await cdn.uploadFromLink(audioLink, `yt_${result.id || Date.now()}.mp3`);
    audioUrl = uploaded.url;
    audioSize = uploaded.size;
  } catch {}
  return { id: result.id, title: result.title, duration: result.duration, thumbnail: result.thumbnail, url: audioUrl, size: audioSize };
}

// gambar dari teks: text2img dulu, kalau sumbernya lagi nolak pakai turbo-image
async function makeImage(prompt, cdn) {
  try {
    return await proxyApicloud('/ai/text2img', { prompt }, cdn);
  } catch (error) {
    if (error && error.statusCode === 400) throw error;
    return proxyApicloud('/ai/turbo-image', { raw: '1', prompt }, cdn);
  }
}

module.exports = { proxyKyzz, readKyzzAccess, isKyzzPathOpen, readKyzzQuota, hideSourceLinks, makeMultipartBody, readFileExtension, proxyApicloud, readYoutubeAudio, makeImage };
