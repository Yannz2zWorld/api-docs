'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'SnackVideo',
  category: 'Downloader',
  path: '/api/downloader/snackvideo',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Download video dari SnackVideo dengan metadata lengkap',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/downloader/snackvideo', 'GET', values, cdn);
  }
};
