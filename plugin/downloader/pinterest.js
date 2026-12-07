'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Pinterest',
  category: 'Downloader',
  path: '/api/downloader/pinterest',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Download video/foto dari Pinterest',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/downloader/pinterest', 'GET', values, cdn);
  }
};
