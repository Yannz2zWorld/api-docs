'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Facebook',
  category: 'Downloader',
  path: '/api/downloader/facebook',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Download video dari Facebook',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/downloader/facebook', 'GET', values, cdn);
  }
};
