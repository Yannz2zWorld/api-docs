'use strict';
// Helper proxy ke api.pitucode.com. Dipake plugin yang sumbernya pitucode.
// Apikey diambil dari env PITUCODE_API_KEY, jangan ditulis di kode.
const PITUCODE_BASE = 'https://api.pitucode.com';
const PITUCODE_TIMEOUT_MS = 30000;

function makeUpstreamError(statusCode, publicMessage) {
  const error = new Error('Upstream gagal: ' + publicMessage);
  error.statusCode = statusCode;
  error.publicMessage = publicMessage;
  return error;
}

function getApiKey() {
  const apiKey = process.env.PITUCODE_API_KEY;
  if (!apiKey) throw makeUpstreamError(503, 'Endpoint ini belum siap. Coba lagi nanti ya.');
  return apiKey;
}

async function handleResponse(upstreamResponse) {
  const upstreamJson = await upstreamResponse.json().catch(() => null);
  if (!upstreamResponse.ok || !upstreamJson || upstreamJson.success === false) {
    const upstreamStatus = upstreamResponse.status >= 500 || !upstreamResponse.ok ? 502 : 400;
    throw makeUpstreamError(upstreamStatus, (upstreamJson && upstreamJson.message) || 'Endpoint lagi error. Coba lagi nanti ya.');
  }
  return upstreamJson.data !== undefined ? upstreamJson.data : upstreamJson.result;
}

// GET request ke pitucode
async function proxyPitucode(pitucodePath, values) {
  const apiKey = getApiKey();
  const requestUrl = new URL(PITUCODE_BASE + pitucodePath);
  for (const [parameterName, parameterValue] of Object.entries(values)) requestUrl.searchParams.set(parameterName, parameterValue);

  let upstreamResponse;
  try {
    upstreamResponse = await fetch(requestUrl.toString(), { headers: { 'x-api-key': apiKey }, signal: AbortSignal.timeout(PITUCODE_TIMEOUT_MS) });
  } catch {
    throw makeUpstreamError(504, 'Endpoint kelamaan jawab. Coba lagi nanti ya.');
  }
  return handleResponse(upstreamResponse);
}

// POST form-data ke pitucode (buat endpoint yang butuh upload file)
async function proxyPitucodeForm(pitucodePath, formData) {
  const apiKey = getApiKey();
  const requestUrl = PITUCODE_BASE + pitucodePath;

  let upstreamResponse;
  try {
    upstreamResponse = await fetch(requestUrl, {
      method: 'POST',
      headers: { 'x-api-key': apiKey },
      body: formData,
      signal: AbortSignal.timeout(PITUCODE_TIMEOUT_MS),
    });
  } catch {
    throw makeUpstreamError(504, 'Endpoint kelamaan jawab. Coba lagi nanti ya.');
  }
  return handleResponse(upstreamResponse);
}

module.exports = { proxyPitucode, proxyPitucodeForm };
