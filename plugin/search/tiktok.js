'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'TikTok',
  category: 'Search',
  path: '/api/search/tiktok',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'TikTok Search',
  parameters: [{"name": "q", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/search/tiktok', 'GET', values, cdn);
  }
};
