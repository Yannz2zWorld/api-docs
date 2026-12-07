'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Bilibili',
  category: 'Downloader',
  path: '/api/downloader/bilibili',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Download video and audio from Bilibili',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/downloader/bilibili', 'GET', values, cdn);
  }
};
