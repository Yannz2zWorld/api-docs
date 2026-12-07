'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Twitter',
  category: 'Downloader',
  path: '/api/downloader/twitter',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Download Twitter (X) videos, images',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/downloader/twitter', 'GET', values, cdn);
  }
};
