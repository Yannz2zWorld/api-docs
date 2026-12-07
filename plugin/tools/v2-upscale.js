'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Upscale v2',
  category: 'Tools',
  path: '/api/tools/v2/upscale',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Upscale image quality',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/v2/upscale', 'GET', values, cdn);
  }
};
