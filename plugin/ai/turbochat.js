'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'TurboChat',
  category: 'Ai',
  path: '/api/ai/turbochat',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Chat dengan TurboChat AI',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/turbochat', 'GET', values, cdn);
  }
};
