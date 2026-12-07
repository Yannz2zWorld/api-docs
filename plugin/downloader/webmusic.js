'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'WebMusic',
  category: 'Downloader',
  path: '/api/downloader/webmusic',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Get download links from WebMusic',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/downloader/webmusic', 'GET', values, cdn);
  }
};
