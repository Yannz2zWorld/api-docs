'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Komiku Home',
  category: 'Anime',
  path: '/api/anime/komiku/home',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Get latest manga updates from Komiku homepage',
  parameters: [],
  async run({ values, cdn }) {
    return proxyNexray('/anime/komiku/home', 'GET', values, cdn);
  }
};
