'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Spotify',
  category: 'Downloader',
  path: '/api/downloader/spotify',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Download audio dari Spotify',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/downloader/spotify', 'GET', values, cdn);
  }
};
