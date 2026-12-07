'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Komiku Popular',
  category: 'Anime',
  path: '/api/anime/komiku/popular',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Get list of popular manga from Komiku',
  parameters: [{"name": "page", "required": false}],
  async run({ values, cdn }) {
    return proxyNexray('/anime/komiku/popular', 'GET', values, cdn);
  }
};
