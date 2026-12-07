'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'CapCut',
  category: 'Downloader',
  path: '/api/downloader/capcut',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Download video dari CapCut',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/downloader/capcut', 'GET', values, cdn);
  }
};
