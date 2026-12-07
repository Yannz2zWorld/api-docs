'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'MediaFire',
  category: 'Downloader',
  path: '/api/downloader/mediafire',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Download file dari MediaFire dengan informasi metadata',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/downloader/mediafire', 'GET', values, cdn);
  }
};
