'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'NPM Package',
  category: 'Downloader',
  path: '/api/downloader/npm',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Get information about NPM packages',
  parameters: [{"name": "q", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/downloader/npm', 'GET', values, cdn);
  }
};
