'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Videy',
  category: 'Downloader',
  path: '/api/downloader/videy',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Download video dari Videy.co',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/downloader/videy', 'GET', values, cdn);
  }
};
