'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Hammer',
  category: 'Ai',
  path: '/api/ai/hammer',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Chat dengan Hammer AI',
  parameters: [{"name": "text", "required": true}, {"name": "model", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/hammer', 'GET', values, cdn);
  }
};
