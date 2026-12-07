'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Scribd',
  category: 'Downloader',
  path: '/api/downloader/scribd',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Download file scribd',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/downloader/scribd', 'GET', values, cdn);
  }
};
