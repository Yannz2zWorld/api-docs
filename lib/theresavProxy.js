'use strict';
// Helper proxy ke api.theresav.eu. Dipake semua plugin theresav.
// Apikey diambil dari env THERESAV_API_KEY, jangan ditulis di kode.
const { makeMultipartBody } = require('./kyzzProxy');
const THERESAV_BASE = 'https://api.theresav.eu';

function makeUpstreamError(statusCode, publicMessage) {
  const error = new Error('Upstream gagal');
  error.statusCode = statusCode;
  error.publicMessage = publicMessage;
  return error;
}

// fileFields = field yang aslinya upload file. User ngisi link, dikirim ke theresav sebagai file.
async function proxyTheresav(theresavPath, method, values, cdn, fileFields = []) {
  const apiKey = process.env.THERESAV_API_KEY;
  if (!apiKey) throw makeUpstreamError(503, 'Endpoint ini belum siap. Coba lagi nanti ya.');
  const requestUrl = new URL(THERESAV_BASE + theresavPath);
  const fetchOptions = { method, headers: { 'x-apikey': apiKey } };
  if (method === 'GET') {
    for (const [parameterName, parameterValue] of Object.entries(values)) requestUrl.searchParams.set(parameterName, parameterValue);
  } else if (fileFields.length) {
    fetchOptions.body = await makeMultipartBody(values, fileFields);
  } else {
    fetchOptions.headers['Content-Type'] = 'application/json';
    fetchOptions.body = JSON.stringify(values);
  }
  const upstreamResponse = await fetch(requestUrl.toString(), fetchOptions);
  const contentType = upstreamResponse.headers.get('content-type') || '';

  // hasil gambar/video langsung (contoh: cecan) -> upload ke CDN sendiri
  if (upstreamResponse.ok && !contentType.includes('application/json')) {
    const fileBuffer = Buffer.from(await upstreamResponse.arrayBuffer());
    const fileExtension = contentType.includes('png') ? 'png' : contentType.includes('gif') ? 'gif' : contentType.includes('webp') ? 'webp' : contentType.includes('mp4') ? 'mp4' : 'jpg';
    const uploaded = await cdn.uploadBuffer(fileBuffer, `ts_${Date.now()}.${fileExtension}`, contentType.split(';')[0].trim());
    return { url: uploaded.url, type: uploaded.type, size: uploaded.size };
  }

  const upstreamJson = await upstreamResponse.json().catch(() => null);
  if (!upstreamResponse.ok || !upstreamJson) {
    const upstreamMessage = upstreamJson && (upstreamJson.error || upstreamJson.message);
    throw makeUpstreamError(upstreamResponse.status >= 500 ? 502 : (upstreamResponse.status || 502), upstreamMessage || 'Endpoint lagi error. Coba lagi nanti ya.');
  }
  // Theresav kadang balikin status: true tapi isinya error
  if (upstreamJson.status === false || upstreamJson.success === false || upstreamJson.error) {
    throw makeUpstreamError(400, upstreamJson.error || upstreamJson.message || 'Request gagal.');
  }
  const result = upstreamJson.result !== undefined ? upstreamJson.result : upstreamJson.data !== undefined ? upstreamJson.data : upstreamJson;
  if (result && typeof result === 'object' && !Array.isArray(result)) {
    delete result.creator;
    // status/success boolean = tanda sumber. Status teks (contoh "succeeded" di songai) itu data asli.
    if (typeof result.status === 'boolean') delete result.status;
    if (typeof result.success === 'boolean') delete result.success;
    // author di dalam result itu data asli (contoh nama pengunggah), cuma dibuang kalau nempel di jawaban luar
    if (result === upstreamJson) delete result.author;
  }
  return result;
}

module.exports = { proxyTheresav };
