'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Komiku Search',
  category: 'Anime',
  path: '/api/anime/komiku/search',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Search komiku by keyword',
  parameters: [{"name": "q", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/anime/komiku/search', 'GET', values, cdn);
  }
};
