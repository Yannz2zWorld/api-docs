'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Kraken Files',
  category: 'Downloader',
  path: '/api/downloader/krakenfiles',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Download media krakenfiles',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/downloader/krakenfiles', 'GET', values, cdn);
  }
};
