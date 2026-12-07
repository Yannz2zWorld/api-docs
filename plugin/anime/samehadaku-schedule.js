'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Samehadaku Schedule',
  category: 'Anime',
  path: '/api/anime/samehadaku/schedule',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Get weekly anime schedule from Monday to Sunday',
  parameters: [],
  async run({ values, cdn }) {
    return proxyNexray('/anime/samehadaku/schedule', 'GET', values, cdn);
  }
};
