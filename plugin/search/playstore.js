'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Play Store',
  category: 'Search',
  path: '/api/search/playstore',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Mencari aplikasi di Google Play Store',
  parameters: [{"name": "q", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/search/playstore', 'GET', values, cdn);
  }
};
