'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');
const { proxyApicloud, readYoutubeAudio } = require('../../lib/apicloudProxy');

module.exports = {
  name: 'YT-Play',
  category: 'Downloader',
  path: '/api/downloader/ytplay',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Cari dan download MP3 dari YouTube',
  parameters: [{"name": "q", "required": true}],
  async run({ values, cdn }) {
    // info lagu dari nexray, kalau gagal cari lewat api-cloud
    let result;
    try {
      result = await proxyNexray('/downloader/ytplay', 'GET', values, cdn);
    } catch {
      const found = await proxyApicloud('/downloader/ytplayv2', { q: values.q }, cdn);
      result = { title: found.title, channel: found.channel, id: found.id, duration: found.length, views: found.views, upload_at: found.published, thumbnail: found.thumb };
    }
    // link mp3 nexray udah mati, diganti mp3 dari api-cloud
    const audio = await readYoutubeAudio(`https://www.youtube.com/watch?v=${result.id}`, cdn);
    result.download_url = audio.url;
    return result;
  }
};
