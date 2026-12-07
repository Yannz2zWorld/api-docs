'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Ideogram',
  category: 'Ai',
  path: '/api/ai/ideogram',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Generate image using Ideogram AI',
  parameters: [{"name": "prompt", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/ideogram', 'GET', values, cdn);
  }
};
