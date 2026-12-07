'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Upscale v3',
  category: 'Tools',
  path: '/api/tools/v3/upscale',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Upscale image quality',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/v3/upscale', 'GET', values, cdn);
  }
};
