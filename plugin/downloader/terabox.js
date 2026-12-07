'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Terabox',
  category: 'Downloader',
  path: '/api/downloader/terabox',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Download video dari Terabox',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/downloader/terabox', 'GET', values, cdn);
  }
};
