'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Tebak Lirik',
  category: 'Games',
  path: '/api/games/tebaklirik',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Get random song lyric guessing question',
  parameters: [],
  async run({ values, cdn }) {
    return proxyNexray('/games/tebaklirik', 'GET', values, cdn);
  }
};
