'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'GSMArena',
  category: 'Search',
  path: '/api/search/gsmarena',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Search for mobile phone information on GSMArena.com',
  parameters: [{"name": "q", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/search/gsmarena', 'GET', values, cdn);
  }
};
