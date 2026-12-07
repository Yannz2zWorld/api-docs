'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'TikTok Trending',
  category: 'Search',
  path: '/api/search/tiktoktrend',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Mendapatkan feed trending TikTok berdasarkan region',
  parameters: [{"name": "id", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/search/tiktoktrend', 'GET', values, cdn);
  }
};
