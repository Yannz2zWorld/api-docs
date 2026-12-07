'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Google Drive',
  category: 'Downloader',
  path: '/api/downloader/googledrive',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Download file dari Google Drive',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/downloader/googledrive', 'GET', values, cdn);
  }
};
