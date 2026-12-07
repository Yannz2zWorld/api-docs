'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Upscale v1',
  category: 'Tools',
  path: '/api/tools/v1/upscale',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Upscale image quality using Ihancer',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/v1/upscale', 'GET', values, cdn);
  }
};
