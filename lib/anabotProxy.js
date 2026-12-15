'use strict';
// Helper proxy ke anabot.my.id (apikey gratis bawaan anabot).
const ANABOT_BASE = 'https://anabot.my.id';
const ANABOT_TIMEOUT_MS = 30000;

function makeUpstreamError(statusCode, publicMessage, panelMessage) {
  const error = new Error(panelMessage || 'Upstream gagal');
  error.statusCode = statusCode;
  error.publicMessage = publicMessage;
  return error;
}

// jawaban JSON -> isi result/data-nya. Jawaban file (gambar dll) -> di-upload ke CDN sendiri.
async function proxyAnabot(providerPath, method, values, cdn) {
  const requestUrl = new URL(ANABOT_BASE + providerPath);
  const fetchOptions = { method, headers: { 'User-Agent': 'YannzApi/1.0' }, signal: AbortSignal.timeout(ANABOT_TIMEOUT_MS) };
  requestUrl.searchParams.set('apikey', 'freeApikey');
  if (method === 'GET') {
    for (const [parameterName, parameterValue] of Object.entries(values)) requestUrl.searchParams.set(parameterName, parameterValue);
  } else {
    fetchOptions.headers['Content-Type'] = 'application/json';
    fetchOptions.body = JSON.stringify(values);
  }

  let upstreamResponse;
  try {
    upstreamResponse = await fetch(requestUrl.toString(), fetchOptions);
  } catch {
    throw makeUpstreamError(504, 'Endpoint kelamaan jawab. Coba lagi nanti ya.', 'anabot nggak jawab (timeout)');
  }
  const contentType = upstreamResponse.headers.get('content-type') || '';
  if (upstreamResponse.ok && !/json|text\/html|text\/plain/i.test(contentType)) {
    const fileBuffer = Buffer.from(await upstreamResponse.arrayBuffer());
    const fileExtension = contentType.includes('png') ? 'png' : contentType.includes('webp') ? 'webp' : contentType.includes('gif') ? 'gif'
      : contentType.includes('mp4') ? 'mp4' : contentType.includes('mpeg') ? 'mp3' : 'jpg';
    const uploaded = await cdn.uploadBuffer(fileBuffer, `anabot_${Date.now()}.${fileExtension}`, contentType.split(';')[0].trim());
    return { url: uploaded.url, type: uploaded.type, size: uploaded.size };
  }

  const upstreamJson = await upstreamResponse.json().catch(() => null);
  if (!upstreamResponse.ok || !upstreamJson || upstreamJson.success === false) {
    const upstreamMessage = upstreamJson && (upstreamJson.error || upstreamJson.message);
    // 400 = input user salah, sisanya dianggap masalah sumber (pindah ke cadangan)
    throw makeUpstreamError(upstreamResponse.status === 400 ? 400 : 502, typeof upstreamMessage === 'string' ? upstreamMessage : 'Endpoint lagi error. Coba lagi nanti ya.',
      `anabot jawab ${upstreamResponse.status}${typeof upstreamMessage === 'string' ? ': ' + upstreamMessage : ''}`);
  }
  const result = upstreamJson.data !== undefined ? upstreamJson.data : upstreamJson;
  if (result && typeof result === 'object' && !Array.isArray(result)) {
    delete result.creator; delete result.credit; delete result.quota;
    // author di dalam result itu data asli (contoh nama pengunggah), cuma dibuang kalau nempel di jawaban luar
    if (result === upstreamJson) delete result.author;
  }
  return result;
}

module.exports = { proxyAnabot };
