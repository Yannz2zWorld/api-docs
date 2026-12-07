'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'iStock',
  category: 'Search',
  path: '/api/search/istock',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Search for images on iStock',
  parameters: [{"name": "q", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/search/istock', 'GET', values, cdn);
  }
};
