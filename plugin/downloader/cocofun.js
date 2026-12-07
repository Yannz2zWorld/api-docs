'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Cocofun',
  category: 'Downloader',
  path: '/api/downloader/cocofun',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Download video dari Cocofun',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/downloader/cocofun', 'GET', values, cdn);
  }
};
