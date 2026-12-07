'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'All-in-One',
  category: 'Downloader',
  path: '/api/downloader/aio',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Download video from various social media platforms',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/downloader/aio', 'GET', values, cdn);
  }
};
