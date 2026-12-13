'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'YT-Play',
  category: 'Downloader',
  path: '/api/downloader/ytplay',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Cari dan download MP3 dari YouTube',
  parameters: [{"name": "q", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/downloader/ytplay', 'GET', values, cdn);
  }
};
