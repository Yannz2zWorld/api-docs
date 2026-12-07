'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'TikTok',
  category: 'Downloader',
  path: '/api/downloader/tiktok',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Download video/foto dari TikTok',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/downloader/tiktok', 'GET', values, cdn);
  }
};
