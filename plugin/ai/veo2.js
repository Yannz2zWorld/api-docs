'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Veo2',
  category: 'Ai',
  path: '/api/ai/veo2',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Generate video menggunakan Veo2 AI',
  parameters: [{"name": "prompt", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/veo2', 'GET', values, cdn);
  }
};
