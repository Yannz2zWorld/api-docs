'use strict';
// Helper proxy ke api.nexray.eu.cc. Dipake semua plugin nexray.
const NEXRAY_BASE = 'https://api.nexray.eu.cc';

async function proxyNexray(nexrayPath, method, values, cdn) {
  const url = new URL(NEXRAY_BASE + nexrayPath);
  const fetchOptions = { method, headers: { 'User-Agent': 'YannzApi/1.0' } };
  if (method === 'GET') {
    for (const [key, val] of Object.entries(values)) url.searchParams.set(key, val);
  } else {
    fetchOptions.headers['Content-Type'] = 'application/json';
    fetchOptions.body = JSON.stringify(values);
  }
  const response = await fetch(url.toString(), fetchOptions);
  if (!response.ok) {
    // pesan asli nexray cuma buat Panel (Kesehatan API), user tetap dapat pesan umum
    const errorJson = await response.json().catch(() => null);
    const error = new Error(`nexray jawab ${response.status}${errorJson && errorJson.error ? ': ' + errorJson.error : ''}`);
    error.statusCode = response.status >= 500 ? 502 : response.status;
    error.publicMessage = 'Endpoint lagi error. Coba lagi nanti ya.';
    throw error;
  }
  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    const buffer = Buffer.from(await response.arrayBuffer());
    const ext = contentType.includes('png') ? 'png' : contentType.includes('gif') ? 'gif' : contentType.includes('mp4') ? 'mp4' : contentType.includes('mp3') ? 'mp3' : contentType.includes('webp') ? 'webp' : 'bin';
    const uploaded = await cdn.uploadBuffer(buffer, `nx_${Date.now()}.${ext}`, contentType.split(';')[0].trim());
    return { url: uploaded.url, type: uploaded.type, size: uploaded.size };
  }
  const json = await response.json();
  if (json.status === false) {
    const error = new Error(json.error || 'Upstream error');
    error.statusCode = 400;
    error.publicMessage = json.error || json.message || 'Request gagal.';
    throw error;
  }
  const result = json.result !== undefined ? json.result : json.data !== undefined ? json.data : json;
  if (result && typeof result === 'object' && !Array.isArray(result)) {
    delete result.creator;
    // author di dalam result itu data asli (contoh nama pengunggah), cuma dibuang kalau nempel di jawaban luar
    if (result === json) delete result.author;
  }
  if (result && typeof result === 'object') {
    for (const key of ['url', 'image', 'video', 'audio', 'download', 'thumbnail', 'link', 'imageUrl', 'videoUrl', 'audioUrl', 'downloadUrl', 'mp3', 'mp4']) {
      if (typeof result[key] === 'string' && (result[key].includes('nexray') || result[key].includes('cdn.') || result[key].startsWith('http'))) {
        try { result[key] = (await cdn.uploadFromLink(result[key], key + '_' + Date.now())).url; } catch {}
      }
    }
  }
  return result;
}

module.exports = { proxyNexray };
