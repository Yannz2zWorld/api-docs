'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Mountain',
  category: 'Ephoto',
  path: '/api/ephoto/mountain',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Convert photo to mountain hiking style',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ephoto/mountain', 'GET', values, cdn);
  }
};
