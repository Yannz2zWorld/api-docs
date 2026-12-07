'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Samehadaku Search',
  category: 'Anime',
  path: '/api/anime/samehadaku/search',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Search for anime by keyword',
  parameters: [{"name": "q", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/anime/samehadaku/search', 'GET', values, cdn);
  }
};
