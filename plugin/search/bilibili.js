'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Bilibili',
  category: 'Search',
  path: '/api/search/bilibili',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Search videos on Bilibili',
  parameters: [{"name": "q", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/search/bilibili', 'GET', values, cdn);
  }
};
