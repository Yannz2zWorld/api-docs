'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Douyin',
  category: 'Downloader',
  path: '/api/downloader/douyin',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Download video dari Douyin',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/downloader/douyin', 'GET', values, cdn);
  }
};
