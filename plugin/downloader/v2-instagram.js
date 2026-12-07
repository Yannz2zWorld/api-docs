'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Instagram v2',
  category: 'Downloader',
  path: '/api/downloader/v2/instagram',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Download video/foto dari Instagram',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/downloader/v2/instagram', 'GET', values, cdn);
  }
};
