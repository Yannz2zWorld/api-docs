'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'SFile',
  category: 'Downloader',
  path: '/api/downloader/sfile',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Download file dari SFile',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/downloader/sfile', 'GET', values, cdn);
  }
};
