'use strict';
const { proxyKyzz } = require('../../lib/kyzzProxy');

// cadangan kalau kyzz gagal: api-cloud text2img, kalau ditolak pakai turbo-image.
// Apikey diambil dari env APICLOUD_API_KEY, jangan ditulis di kode.
async function makeImage(prompt, cdn) {
  const apiKey = process.env.APICLOUD_API_KEY;
  if (!apiKey) throw Object.assign(new Error('Upstream gagal'), { statusCode: 503, publicMessage: 'Endpoint ini belum siap. Coba lagi nanti ya.' });
  let lastStatus = null;
  for (const imagePath of [`/ai/text2img?prompt=${encodeURIComponent(prompt)}`, `/ai/turbo-image?raw=1&prompt=${encodeURIComponent(prompt)}`]) {
    const upstreamResponse = await fetch('https://api-cloud.my.id' + imagePath, { headers: { 'x-api-key': apiKey }, signal: AbortSignal.timeout(120000) }).catch(() => null);
    const contentType = (upstreamResponse && upstreamResponse.headers.get('content-type')) || '';
    if (!upstreamResponse || !upstreamResponse.ok || !contentType.startsWith('image/')) {
      lastStatus = upstreamResponse ? upstreamResponse.status : 'timeout';
      continue;
    }
    const uploaded = await cdn.uploadBuffer(Buffer.from(await upstreamResponse.arrayBuffer()), `ac_${Date.now()}.${contentType.includes('png') ? 'png' : 'jpg'}`, contentType.split(';')[0].trim());
    return { url: uploaded.url, type: uploaded.type, size: uploaded.size };
  }
  throw Object.assign(new Error(`api-cloud jawab ${lastStatus}`), { statusCode: 502, publicMessage: 'Endpoint lagi error. Coba lagi nanti ya.' });
}

module.exports = {
  name: "Text to Image 2",
  category: "Ai Image",
  path: "/api/ai-image/text2img2",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Generate gambar dari teks prompt menggunakan Pixelbin AI (nanoBanana)",
  parameters: [{"name":"prompt","required":true,"example":"a cute cyberpunk kitten in neon city, 8k resolution"},{"name":"ratio","required":false,"example":"1:1","description":"pilihan: 1:1, 16:9, 9:16, 4:3, 3:4"}],
  async run({ values, cdn }) {
    try {
      return await proxyKyzz("/api/ai-image/text2img2", 'GET', values, cdn);
    } catch (error) {
      // input salah tetap dikasih tau, selain itu pindah ke api-cloud
      if (error && error.statusCode === 400) throw error;
      return makeImage(values.prompt, cdn);
    }
  }
};
