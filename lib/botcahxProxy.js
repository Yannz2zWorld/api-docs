'use strict';
// Helper proxy ke api.botcahx.eu.org. Apikey diambil dari env BOTCAHX_API_KEY, jangan ditulis di kode.
const BOTCAHX_BASE = 'https://api.botcahx.eu.org';
const BOTCAHX_TIMEOUT_MS = 60000;

function makeUpstreamError(statusCode, publicMessage, panelMessage) {
  const error = new Error(panelMessage || 'Upstream gagal');
  error.statusCode = statusCode;
  error.publicMessage = publicMessage;
  return error;
}

// Edit gambar botcahx (jadidisney, jadipixar dll) jawab jobId dulu. Hasilnya dicek di status tiap 3 detik sampai jadi.
async function waitBotcahxJob(jobType, jobId, cdn) {
  const startedAt = Date.now();
  while (Date.now() - startedAt < 120000) {
    await new Promise((resolve) => setTimeout(resolve, 3000));
    const statusUrl = `${BOTCAHX_BASE}/api/maker/status/editing-image?type=${encodeURIComponent(jobType)}&jobId=${encodeURIComponent(jobId)}`;
    const statusResponse = await fetch(statusUrl, { headers: { 'User-Agent': 'YannzApi/1.0' }, signal: AbortSignal.timeout(30000) }).catch(() => null);
    if (!statusResponse) continue;
    const contentType = statusResponse.headers.get('content-type') || '';
    if (statusResponse.ok && /^image\//i.test(contentType)) {
      const fileBuffer = Buffer.from(await statusResponse.arrayBuffer());
      const uploaded = await cdn.uploadBuffer(fileBuffer, `botcahx_${Date.now()}.${contentType.includes('png') ? 'png' : contentType.includes('webp') ? 'webp' : 'jpg'}`, contentType.split(';')[0].trim());
      return { url: uploaded.url, type: uploaded.type, size: uploaded.size };
    }
    const statusJson = await statusResponse.json().catch(() => null);
    if (!statusJson || statusJson.status === 'pending') continue;
    if (statusJson.status === false) {
      throw makeUpstreamError(502, 'Endpoint lagi error. Coba lagi nanti ya.', `botcahx job ${jobType} gagal: ${statusJson.message || statusResponse.status}`);
    }
    const resultUrl = typeof statusJson.result === 'string' ? statusJson.result : statusJson.url;
    if (resultUrl) return { url: resultUrl };
  }
  throw makeUpstreamError(504, 'Endpoint kelamaan jawab. Coba lagi nanti ya.', `botcahx job ${jobType} nggak selesai 2 menit`);
}

// jawaban JSON -> isi result/data-nya. Jawaban file (gambar dll) -> di-upload ke CDN sendiri.
async function proxyBotcahx(providerPath, method, values, cdn) {
  const apiKey = process.env.BOTCAHX_API_KEY;
  if (!apiKey) throw makeUpstreamError(503, 'Endpoint ini belum siap. Coba lagi nanti ya.', 'BOTCAHX_API_KEY belum diisi');
  const requestUrl = new URL(BOTCAHX_BASE + providerPath);
  const fetchOptions = { method, headers: { 'User-Agent': 'YannzApi/1.0' }, signal: AbortSignal.timeout(BOTCAHX_TIMEOUT_MS) };
  requestUrl.searchParams.set('apikey', apiKey);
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
    throw makeUpstreamError(504, 'Endpoint kelamaan jawab. Coba lagi nanti ya.', 'botcahx nggak jawab (timeout)');
  }
  const contentType = upstreamResponse.headers.get('content-type') || '';
  if (upstreamResponse.ok && !/json|text\/html|text\/plain/i.test(contentType)) {
    const fileBuffer = Buffer.from(await upstreamResponse.arrayBuffer());
    const fileExtension = contentType.includes('png') ? 'png' : contentType.includes('webp') ? 'webp' : contentType.includes('gif') ? 'gif'
      : contentType.includes('mp4') ? 'mp4' : contentType.includes('mpeg') ? 'mp3' : 'jpg';
    const uploaded = await cdn.uploadBuffer(fileBuffer, `botcahx_${Date.now()}.${fileExtension}`, contentType.split(';')[0].trim());
    return { url: uploaded.url, type: uploaded.type, size: uploaded.size };
  }

  const upstreamJson = await upstreamResponse.json().catch(() => null);
  // botcahx kadang balas status angka (contoh {"status":408,"error":"Emror"}) = gagal juga
  if (!upstreamResponse.ok || !upstreamJson || upstreamJson.status === false || (typeof upstreamJson.status === 'number' && upstreamJson.status >= 400)) {
    const upstreamMessage = upstreamJson && (upstreamJson.error || upstreamJson.message);
    // pesan "Input Parameter ..." = parameter kurang, jadi 400. Nama apikey dibuang dari pesannya.
    const isInputProblem = upstreamResponse.status === 400 || /input parameter|masukk?an parameter/i.test(String(upstreamMessage || ''));
    const publicMessage = typeof upstreamMessage === 'string' ? upstreamMessage.replace(/\s*(&|,)?\s*(apikey|akseskey)\b/gi, '').trim() : '';
    // 400 = input user salah, sisanya dianggap masalah sumber (pindah ke cadangan)
    throw makeUpstreamError(isInputProblem ? 400 : 502, publicMessage || 'Endpoint lagi error. Coba lagi nanti ya.',
      `botcahx jawab ${upstreamResponse.status}${typeof upstreamMessage === 'string' ? ': ' + upstreamMessage : ''}`);
  }
  const result = upstreamJson.result !== undefined ? upstreamJson.result : upstreamJson;
  if (result && typeof result === 'object' && !Array.isArray(result)) {
    delete result.creator; delete result.credit; delete result.quota;
    // author di dalam result itu data asli (contoh nama pengunggah), cuma dibuang kalau nempel di jawaban luar
    if (result === upstreamJson) delete result.author;
  }
  if (result && typeof result === 'object' && result.jobId && result.type) return waitBotcahxJob(result.type, result.jobId, cdn);
  return result;
}

module.exports = { proxyBotcahx };
