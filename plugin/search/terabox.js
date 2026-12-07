'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Terabox',
  category: 'Search',
  path: '/api/search/terabox',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Search files dari Terabox',
  parameters: [{"name": "q", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/search/terabox', 'GET', values, cdn);
  }
};
