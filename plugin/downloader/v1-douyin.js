'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Douyin v1',
  category: 'Downloader',
  path: '/api/downloader/v1/douyin',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Download video dari Douyin',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/downloader/v1/douyin', 'GET', values, cdn);
  }
};
