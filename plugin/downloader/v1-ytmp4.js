'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'YouTube-MP4 v1',
  category: 'Downloader',
  path: '/api/downloader/v1/ytmp4',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Download video MP4 dari YouTube v1',
  parameters: [{"name": "url", "required": true}, {"name": "resolusi", "required": false}],
  async run({ values, cdn }) {
    return proxyNexray('/downloader/v1/ytmp4', 'GET', values, cdn);
  }
};
