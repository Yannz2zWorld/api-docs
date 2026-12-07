'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'YouTube-MP3 v1',
  category: 'Downloader',
  path: '/api/downloader/v1/ytmp3',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Download MP3 dari YouTube',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/downloader/v1/ytmp3', 'GET', values, cdn);
  }
};
