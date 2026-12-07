'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Pinterest',
  category: 'Search',
  path: '/api/search/pinterest',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Search for images on Pinterest',
  parameters: [{"name": "q", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/search/pinterest', 'GET', values, cdn);
  }
};
