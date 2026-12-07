'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Comic',
  category: 'Ephoto',
  path: '/api/ephoto/comic',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Convert an image to comic-style',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ephoto/comic', 'GET', values, cdn);
  }
};
