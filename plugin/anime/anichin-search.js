'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Anichin Search',
  category: 'Anime',
  path: '/api/anime/anichin/search',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Search for anime by keyword',
  parameters: [{"name": "q", "required": true}, {"name": "page", "required": false}],
  async run({ values, cdn }) {
    return proxyNexray('/anime/anichin/search', 'GET', values, cdn);
  }
};
