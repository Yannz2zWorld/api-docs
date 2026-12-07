'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Brave Green',
  category: 'Ephoto',
  path: '/api/ephoto/bravegreen',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Apply a green-to-pink duotone filter to an image',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ephoto/bravegreen', 'GET', values, cdn);
  }
};
