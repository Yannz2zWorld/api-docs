'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Borealis',
  category: 'Ephoto',
  path: '/api/ephoto/borealis',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Convert photo to borealis style',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ephoto/borealis', 'GET', values, cdn);
  }
};
