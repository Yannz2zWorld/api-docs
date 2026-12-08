'use strict';
const { proxyKyzz } = require('../../lib/kyzzProxy');

// Urutan: remini theresav -> kyzz. Kalau dua-duanya gagal, API lanjut ke cadangan (nexray hdvideo).
// Apikey theresav diambil dari env THERESAV_API_KEY, jangan ditulis di kode.
const THERESAV_REMINI_URL = 'https://api.theresav.eu/api/video/remini?download=true';
const THERESAV_TIMEOUT_MS = 240000;
const SOURCE_VIDEO_TIMEOUT_MS = 20000;

async function enhanceWithTheresav(videoBuffer) {
  const apiKey = process.env.THERESAV_API_KEY;
  if (!apiKey) throw new Error('THERESAV_API_KEY belum diisi');
  const form = new FormData();
  form.append('file', new Blob([videoBuffer], { type: 'video/mp4' }), 'video.mp4');
  form.append('download', 'true');

  const response = await fetch(THERESAV_REMINI_URL, {
    method: 'POST',
    headers: { 'x-apikey': apiKey },
    body: form,
    signal: AbortSignal.timeout(THERESAV_TIMEOUT_MS)
  });
  const resultBuffer = Buffer.from(await response.arrayBuffer());
  const contentType = response.headers.get('content-type') || '';
  if (!response.ok || !/video|octet-stream/.test(contentType)) {
    throw new Error(`theresav ${response.status}: ${resultBuffer.toString().slice(0, 200)}`);
  }
  return resultBuffer;
}

module.exports = {
  name: "HD Video Enhancer",
  category: "Tools",
  path: "/api/tools/hdvid",
  method: 'POST',
  premium: false,
  source: 'local',
  description: "Upscale dan enhance kualitas video hingga resolusi 4K menggunakan AI",
  parameters: [{"name":"video","required":false,"description":"link file (gambar / video / audio)"},{"name":"file","required":false,"description":"link file (gambar / video / audio)"},{"name":"resolution","required":false,"example":"4k"},{"name":"url","required":false}],
  async run({ values, cdn }) {
    const videoUrl = String(values.video || values.file || values.url || '').trim();
    if (!/^https?:\/\//i.test(videoUrl)) {
      const inputError = new Error('Link video belum diisi');
      inputError.statusCode = 400;
      inputError.publicMessage = 'Isi parameter video dengan link video.';
      throw inputError;
    }
    try {
      const sourceResponse = await fetch(videoUrl, { signal: AbortSignal.timeout(SOURCE_VIDEO_TIMEOUT_MS) });
      if (!sourceResponse.ok) throw new Error(`video sumber ${sourceResponse.status}`);
      const videoBuffer = Buffer.from(await sourceResponse.arrayBuffer());
      const hdBuffer = await enhanceWithTheresav(videoBuffer);
      const uploaded = await cdn.uploadBuffer(hdBuffer, `hd_${Date.now()}.mp4`, 'video/mp4');
      return { url: uploaded.url, type: uploaded.type, size: uploaded.size };
    } catch (error) {
      console.error('HD video theresav gagal, pakai kyzz:', error.message);
      return proxyKyzz("/api/tools/hdvid", 'POST', values, cdn, ["video","file"]);
    }
  }
};
