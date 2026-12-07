'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Susun Kata',
  category: 'Games',
  path: '/api/games/susunkata',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Get random susun kata question',
  parameters: [],
  async run({ values, cdn }) {
    return proxyNexray('/games/susunkata', 'GET', values, cdn);
  }
};
