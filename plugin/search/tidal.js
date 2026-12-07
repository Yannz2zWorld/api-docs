'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Tidal',
  category: 'Search',
  path: '/api/search/tidal',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Search music dari Tidal',
  parameters: [{"name": "q", "required": true}, {"name": "type", "required": false}],
  async run({ values, cdn }) {
    return proxyNexray('/search/tidal', 'GET', values, cdn);
  }
};
