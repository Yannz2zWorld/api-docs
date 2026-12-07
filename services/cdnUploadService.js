'use strict';
// Upload hasil endpoint (misal file downloader) ke CDN YANN, balikin link-nya.
// Pengaturan: CDN_URL (default https://cdn.yann-ajah.web.id) dan CDN_BOT_API_KEY (= BOT_API_KEY di .env CDN).
const DEFAULT_CDN_URL = 'https://cdn.yann-ajah.web.id';

function readCdnUrl() {
  return (process.env.CDN_URL || DEFAULT_CDN_URL).replace(/\/+$/, '');
}

function isConfigured() {
  return Boolean(process.env.CDN_BOT_API_KEY);
}

// hasil: { url, name, type, size, expire }
async function uploadBuffer(fileBuffer, fileName, mimeType = 'application/octet-stream') {
  if (!isConfigured()) throw Object.assign(new Error('CDN_BOT_API_KEY belum diatur.'), { code: 'CDN_NOT_CONFIGURED' });
  const formData = new FormData();
  formData.append('file', new Blob([fileBuffer], { type: mimeType }), fileName);
  const cdnResponse = await fetch(`${readCdnUrl()}/api/upload`, {
    method: 'POST',
    headers: { 'x-api-key': process.env.CDN_BOT_API_KEY },
    body: formData,
    signal: AbortSignal.timeout(60000)
  });
  const cdnResult = await cdnResponse.json().catch(() => ({}));
  if (!cdnResponse.ok || cdnResult.status !== true) {
    throw Object.assign(new Error('Upload ke CDN gagal.'), { code: cdnResult.error || `CDN_HTTP_${cdnResponse.status}` });
  }
  return { url: cdnResult.url, name: cdnResult.name, type: cdnResult.type, size: cdnResult.size, expire: cdnResult.expire };
}

// download dari link terus upload ke CDN (buat downloader)
async function uploadFromLink(fileLink, fileName) {
  const sourceResponse = await fetch(fileLink, { signal: AbortSignal.timeout(60000) });
  if (!sourceResponse.ok) throw Object.assign(new Error('File sumber gagal diambil.'), { code: `SOURCE_HTTP_${sourceResponse.status}` });
  // link ke halaman web / JSON bukan file, nggak di-upload (yang manggil tetap pakai link aslinya)
  if (/text\/html|application\/json/i.test(sourceResponse.headers.get('content-type') || '')) {
    throw Object.assign(new Error('Link-nya bukan file.'), { code: 'NOT_A_FILE' });
  }
  const fileBuffer = Buffer.from(await sourceResponse.arrayBuffer());
  return uploadBuffer(fileBuffer, fileName, sourceResponse.headers.get('content-type') || undefined);
}

module.exports = { uploadBuffer, uploadFromLink, isConfigured };
