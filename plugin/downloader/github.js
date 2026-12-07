'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'GitHub',
  category: 'Downloader',
  path: '/api/downloader/github',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Download GitHub repositories',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/downloader/github', 'GET', values, cdn);
  }
};
