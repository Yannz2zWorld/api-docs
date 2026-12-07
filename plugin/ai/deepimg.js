'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'DeepImg',
  category: 'Ai',
  path: '/api/ai/deepimg',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Generate images using DeepImg AI',
  parameters: [{"name": "prompt", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/deepimg', 'GET', values, cdn);
  }
};
