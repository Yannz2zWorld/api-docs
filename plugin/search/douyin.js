'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Douyin',
  category: 'Search',
  path: '/api/search/douyin',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Mencari video di Douyin',
  parameters: [{"name": "q", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/search/douyin', 'GET', values, cdn);
  }
};
