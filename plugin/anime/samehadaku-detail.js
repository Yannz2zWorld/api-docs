'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Samehadaku Detail',
  category: 'Anime',
  path: '/api/anime/samehadaku/detail',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Get detailed information about an anime including episodes and recommendations',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/anime/samehadaku/detail', 'GET', values, cdn);
  }
};
