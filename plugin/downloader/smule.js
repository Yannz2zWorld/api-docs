'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Smule',
  category: 'Downloader',
  path: '/api/downloader/smule',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Download rekaman audio dari Smule',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/downloader/smule', 'GET', values, cdn);
  }
};
