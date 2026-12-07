'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Komiku Detail',
  category: 'Anime',
  path: '/api/anime/komiku/detail',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Get detailed information about a manga including chapters, genres, and metadata',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/anime/komiku/detail', 'GET', values, cdn);
  }
};
