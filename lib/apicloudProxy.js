'use strict';
// Helper proxy ke api-cloud.my.id. Dipake plugin yang sumber lamanya rusak.
// Apikey diambil dari env APICLOUD_API_KEY, jangan ditulis di kode.
const APICLOUD_BASE = 'https://api-cloud.my.id';
const APICLOUD_TIMEOUT_MS = 120000;

function makeUpstreamError(statusCode, publicMessage) {
  const error = new Error('Upstream gagal');
  error.statusCode = statusCode;
  error.publicMessage = publicMessage;
  return error;
}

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

module.exports = { proxyApicloud, readYoutubeAudio, makeImage };
