'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'SaveTube',
  category: 'Downloader',
  path: '/api/downloader/savetube',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Dapatkan media video/audio dari YouTube menggunakan SaveTube',
  parameters: [{"name": "url", "required": true}, {"name": "quality", "required": false}],
  async run({ values, cdn }) {
    return proxyNexray('/downloader/savetube', 'GET', values, cdn);
  }
};
