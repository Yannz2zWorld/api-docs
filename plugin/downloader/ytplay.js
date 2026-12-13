'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');
const { readYoutubeAudio } = require('./ytmp3');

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
    const result = await proxyNexray('/downloader/ytplay', 'GET', values, cdn);
    // link mp3 nexray udah mati, diganti mp3 dari api-cloud (lihat ytmp3.js)
    const audio = await readYoutubeAudio(`https://www.youtube.com/watch?v=${result.id}`, cdn);
    result.download_url = audio.url;
    return result;
  }
};
