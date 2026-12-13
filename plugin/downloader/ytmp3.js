'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'YouTube-MP3',
  category: 'Downloader',
  path: '/api/downloader/ytmp3',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Download MP3 dari YouTube',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/downloader/ytmp3', 'GET', values, cdn);
  }
};
