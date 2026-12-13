'use strict';

// sumber lama (nexray/kyzz/dinonic) ngasih link mp3 yang udah mati, jadi pakai api-cloud.
// Apikey diambil dari env APICLOUD_API_KEY, jangan ditulis di kode.
async function readYoutubeAudio(youtubeUrl, cdn) {
  const apiKey = process.env.APICLOUD_API_KEY;
  if (!apiKey) throw Object.assign(new Error('Upstream gagal'), { statusCode: 503, publicMessage: 'Endpoint ini belum siap. Coba lagi nanti ya.' });
  const upstreamResponse = await fetch(`https://api-cloud.my.id/downloader/youtubev2?quality=128&url=${encodeURIComponent(youtubeUrl)}`, { headers: { 'x-api-key': apiKey }, signal: AbortSignal.timeout(120000) });
  const upstreamJson = await upstreamResponse.json().catch(() => null);
  const result = upstreamJson && upstreamJson.result;
  if (!upstreamResponse.ok || !result || !result.audio || !result.audio.downloadUrl) {
    const upstreamMessage = upstreamJson && (upstreamJson.error || upstreamJson.message);
    throw Object.assign(new Error(`api-cloud jawab ${upstreamResponse.status}${upstreamMessage ? ': ' + upstreamMessage : ''}`), { statusCode: upstreamResponse.status === 400 ? 400 : 502, publicMessage: 'Endpoint lagi error. Coba lagi nanti ya.' });
  }
  // mp3 di-upload ulang ke CDN biar linknya awet
  let audioUrl = result.audio.downloadUrl;
  let audioSize = null;
  try {
    const uploaded = await cdn.uploadFromLink(audioUrl, `yt_${result.id || Date.now()}.mp3`);
    audioUrl = uploaded.url;
    audioSize = uploaded.size;
  } catch {}
  return { title: result.title, duration: result.duration, filesize: audioSize, url: audioUrl };
}

module.exports = {
  name: 'YouTube-MP3',
  category: 'Downloader',
  path: '/api/downloader/ytmp3',
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: 'Download MP3 dari YouTube',
  parameters: [{"name": "url", "required": true}],
  readYoutubeAudio,
  async run({ values, cdn }) {
    return readYoutubeAudio(values.url, cdn);
  }
};
