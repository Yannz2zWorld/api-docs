'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Anichin Genre List',
  category: 'Anime',
  path: '/api/anime/anichin/genres',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Get list of all available genres',
  parameters: [],
  async run({ values, cdn }) {
    return proxyNexray('/anime/anichin/genres', 'GET', values, cdn);
  }
};
