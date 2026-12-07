'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Asah Otak',
  category: 'Games',
  path: '/api/games/asahotak',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Get random asah otak question',
  parameters: [],
  async run({ values, cdn }) {
    return proxyNexray('/games/asahotak', 'GET', values, cdn);
  }
};
