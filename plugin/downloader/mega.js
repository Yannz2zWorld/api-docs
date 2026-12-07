'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Mega',
  category: 'Downloader',
  path: '/api/downloader/mega',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Download file dari MEGA.nz dengan metadata lengkap',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/downloader/mega', 'GET', values, cdn);
  }
};
