'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Wallcraft',
  category: 'Search',
  path: '/api/search/wallcraft',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Search for wallpapers',
  parameters: [{"name": "q", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/search/wallcraft', 'GET', values, cdn);
  }
};
