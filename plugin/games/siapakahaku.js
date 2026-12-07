'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Siapakah Aku',
  category: 'Games',
  path: '/api/games/siapakahaku',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Get random siapakah aku question',
  parameters: [],
  async run({ values, cdn }) {
    return proxyNexray('/games/siapakahaku', 'GET', values, cdn);
  }
};
