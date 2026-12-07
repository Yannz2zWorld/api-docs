'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Vider',
  category: 'Ai',
  path: '/api/ai/vider',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Generate images menggunakan Vider AI',
  parameters: [{"name": "prompt", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/vider', 'GET', values, cdn);
  }
};
