'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'YT-Playvid',
  category: 'Downloader',
  path: '/api/downloader/ytplayvid',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Cari dan download video MP4 dari YouTube',
  parameters: [{"name": "q", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/downloader/ytplayvid', 'GET', values, cdn);
  }
};
