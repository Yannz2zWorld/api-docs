'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Bing Image',
  category: 'Search',
  path: '/api/search/bingimage',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Search for images using Bing image search',
  parameters: [{"name": "q", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/search/bingimage', 'GET', values, cdn);
  }
};
