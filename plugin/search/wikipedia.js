'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Wikipedia',
  category: 'Search',
  path: '/api/search/wikipedia',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Search for articles on Wikipedia',
  parameters: [{"name": "q", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/search/wikipedia', 'GET', values, cdn);
  }
};
