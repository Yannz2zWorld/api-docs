'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Samehadaku Home',
  category: 'Anime',
  path: '/api/anime/samehadaku/home',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Get top 10 weekly, latest updates, and project movies from Samehadaku',
  parameters: [],
  async run({ values, cdn }) {
    return proxyNexray('/anime/samehadaku/home', 'GET', values, cdn);
  }
};
