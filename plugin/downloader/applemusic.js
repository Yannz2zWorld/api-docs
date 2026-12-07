'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Apple Music',
  category: 'Downloader',
  path: '/api/downloader/applemusic',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Download lagu dari Apple Music',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/downloader/applemusic', 'GET', values, cdn);
  }
};
