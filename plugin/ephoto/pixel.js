'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Pixel Art',
  category: 'Ephoto',
  path: '/api/ephoto/pixel',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Convert photo to pixel art style',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ephoto/pixel', 'GET', values, cdn);
  }
};
