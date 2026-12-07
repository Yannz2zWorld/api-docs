'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'CapCut',
  category: 'Search',
  path: '/api/search/capcut',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'CapCut Search',
  parameters: [{"name": "q", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/search/capcut', 'GET', values, cdn);
  }
};
