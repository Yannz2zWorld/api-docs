'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Tebak Tebakan',
  category: 'Games',
  path: '/api/games/tebaktebakan',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Get random riddle/question guessing game',
  parameters: [],
  async run({ values, cdn }) {
    return proxyNexray('/games/tebaktebakan', 'GET', values, cdn);
  }
};
