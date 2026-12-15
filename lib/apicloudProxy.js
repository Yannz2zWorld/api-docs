'use strict';
// Helper proxy ke api-cloud.my.id. Apikey diambil dari env APICLOUD_API_KEY, jangan ditulis di kode.
const APICLOUD_BASE = 'https://api-cloud.my.id';
const APICLOUD_TIMEOUT_MS = 120000;

function makeUpstreamError(statusCode, publicMessage, panelMessage) {
  const error = new Error(panelMessage || 'Upstream gagal');
  error.statusCode = statusCode;
  error.publicMessage = publicMessage;
  return error;
}

// jawaban JSON -> isi result/data-nya. Jawaban file (gambar dll) -> di-upload ke CDN sendiri.
async function proxyApicloud(providerPath, method, values, cdn) {
  const apiKey = process.env.APICLOUD_API_KEY;
  if (!apiKey) throw makeUpstreamError(503, 'Endpoint ini belum siap. Coba lagi nanti ya.', 'APICLOUD_API_KEY belum diisi');
  const requestUrl = new URL(APICLOUD_BASE + providerPath);
  const fetchOptions = { method, headers: { 'User-Agent': 'YannzApi/1.0' }, signal: AbortSignal.timeout(APICLOUD_TIMEOUT_MS) };
  fetchOptions.headers['x-api-key'] = apiKey;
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
    throw makeUpstreamError(504, 'Endpoint kelamaan jawab. Coba lagi nanti ya.', 'apicloud nggak jawab (timeout)');
  }
  const contentType = upstreamResponse.headers.get('content-type') || '';
  if (upstreamResponse.ok && !/json|text\/html|text\/plain/i.test(contentType)) {
    const fileBuffer = Buffer.from(await upstreamResponse.arrayBuffer());
    const fileExtension = contentType.includes('png') ? 'png' : contentType.includes('webp') ? 'webp' : contentType.includes('gif') ? 'gif'
      : contentType.includes('mp4') ? 'mp4' : contentType.includes('mpeg') ? 'mp3' : 'jpg';
    const uploaded = await cdn.uploadBuffer(fileBuffer, `apicloud_${Date.now()}.${fileExtension}`, contentType.split(';')[0].trim());
    return { url: uploaded.url, type: uploaded.type, size: uploaded.size };
  }

  const upstreamJson = await upstreamResponse.json().catch(() => null);
  if (!upstreamResponse.ok || !upstreamJson || upstreamJson.status === false) {
    const upstreamMessage = upstreamJson && (upstreamJson.error || upstreamJson.message);
    // 400 = input user salah, sisanya dianggap masalah sumber (pindah ke cadangan)
    // 404 (data nggak ketemu, contoh username salah) pesannya tetap diteruskan ke user
    throw makeUpstreamError([400, 404].includes(upstreamResponse.status) ? upstreamResponse.status : 502, typeof upstreamMessage === 'string' ? upstreamMessage : 'Endpoint lagi error. Coba lagi nanti ya.',
      `apicloud jawab ${upstreamResponse.status}${typeof upstreamMessage === 'string' ? ': ' + upstreamMessage : ''}`);
  }
  const result = upstreamJson.result !== undefined ? upstreamJson.result : upstreamJson;
  if (result && typeof result === 'object' && !Array.isArray(result)) {
    delete result.creator; delete result.credit; delete result.quota;
    // author di dalam result itu data asli (contoh nama pengunggah), cuma dibuang kalau nempel di jawaban luar
    if (result === upstreamJson) delete result.author;
    // kredit pembuat scraper di sumbernya
    delete result.author_skrep; delete result.kesayangan;
  }
  return result;
}

module.exports = { proxyApicloud };
