'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Spotify Play',
  category: 'Downloader',
  path: '/api/downloader/spotifyplay',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Cari dan download audio MP3 dari Spotify',
  parameters: [{"name": "q", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/downloader/spotifyplay', 'GET', values, cdn);
  }
};
