'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Rednote',
  category: 'Downloader',
  path: '/api/downloader/rednote',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Download media rednote',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/downloader/rednote', 'GET', values, cdn);
  }
};
