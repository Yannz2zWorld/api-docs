'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Tebak Kimia',
  category: 'Games',
  path: '/api/games/tebakkimia',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Get random tebak kimia question with chemical element and its symbol',
  parameters: [],
  async run({ values, cdn }) {
    return proxyNexray('/games/tebakkimia', 'GET', values, cdn);
  }
};
