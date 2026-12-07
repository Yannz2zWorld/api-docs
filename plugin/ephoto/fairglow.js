'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Fair Glow',
  category: 'Ephoto',
  path: '/api/ephoto/fairglow',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Ubah foto ke style fairglow',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ephoto/fairglow', 'GET', values, cdn);
  }
};
