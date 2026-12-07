'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'SFile',
  category: 'Search',
  path: '/api/search/sfile',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Search file dari SFile',
  parameters: [{"name": "q", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/search/sfile', 'GET', values, cdn);
  }
};
