'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Mirror Selfie',
  category: 'Ephoto',
  path: '/api/ephoto/mirror',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Transform photo into a professional mirror selfie with iPhone 17 Pro Max aesthetic',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ephoto/mirror', 'GET', values, cdn);
  }
};
