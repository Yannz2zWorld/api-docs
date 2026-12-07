'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Islamic',
  category: 'Games',
  path: '/api/games/islamic',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Get random Islamic question',
  parameters: [],
  async run({ values, cdn }) {
    return proxyNexray('/games/islamic', 'GET', values, cdn);
  }
};
