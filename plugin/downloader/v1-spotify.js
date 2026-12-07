'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Spotify v1',
  category: 'Downloader',
  path: '/api/downloader/v1/spotify',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Download audio dari Spotify support playlist',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/downloader/v1/spotify', 'GET', values, cdn);
  }
};
