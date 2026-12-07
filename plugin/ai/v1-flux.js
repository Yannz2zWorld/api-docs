'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Flux v1',
  category: 'Ai',
  path: '/api/ai/v1/flux',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Generate images using Flux AI v1',
  parameters: [{"name": "prompt", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/v1/flux', 'GET', values, cdn);
  }
};
