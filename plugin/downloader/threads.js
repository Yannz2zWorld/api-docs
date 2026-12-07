'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Threads',
  category: 'Downloader',
  path: '/api/downloader/threads',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Download Threads content',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/downloader/threads', 'GET', values, cdn);
  }
};
