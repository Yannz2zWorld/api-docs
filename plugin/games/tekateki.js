'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Teka Teki',
  category: 'Games',
  path: '/api/games/tekateki',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Get random puzzle/riddle question',
  parameters: [],
  async run({ values, cdn }) {
    return proxyNexray('/games/tekateki', 'GET', values, cdn);
  }
};
