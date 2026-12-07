'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Brave',
  category: 'Search',
  path: '/api/search/brave',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Search using Brave search engine',
  parameters: [{"name": "q", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/search/brave', 'GET', values, cdn);
  }
};
