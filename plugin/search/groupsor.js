'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Groupsor',
  category: 'Search',
  path: '/api/search/groupsor',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Cari group menggunakan groupsor',
  parameters: [{"name": "q", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/search/groupsor', 'GET', values, cdn);
  }
};
