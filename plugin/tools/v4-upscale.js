'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Upscale v4',
  category: 'Tools',
  path: '/api/tools/v4/upscale',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Upscale image resolution using AI',
  parameters: [{"name": "url", "required": true}, {"name": "resolusi", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/v4/upscale', 'GET', values, cdn);
  }
};
