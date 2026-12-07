'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Resep Koki',
  category: 'Search',
  path: '/api/search/resep',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Search for recipes on ResepKoki.id',
  parameters: [{"name": "q", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/search/resep', 'GET', values, cdn);
  }
};
