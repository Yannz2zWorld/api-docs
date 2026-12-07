'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Upscale v5',
  category: 'Tools',
  path: '/api/tools/v5/upscale',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Upscale image',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/v5/upscale', 'GET', values, cdn);
  }
};
