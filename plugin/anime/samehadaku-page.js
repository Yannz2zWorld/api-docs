'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Samehadaku Page',
  category: 'Anime',
  path: '/api/anime/samehadaku/page',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Get paginated list of all anime',
  parameters: [{"name": "page", "required": false}],
  async run({ values, cdn }) {
    return proxyNexray('/anime/samehadaku/page', 'GET', values, cdn);
  }
};
