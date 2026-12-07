'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Likee',
  category: 'Downloader',
  path: '/api/downloader/likee',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Download video dari Likee',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/downloader/likee', 'GET', values, cdn);
  }
};
