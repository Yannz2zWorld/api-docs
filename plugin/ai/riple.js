'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Riple',
  category: 'Ai',
  path: '/api/ai/riple',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Chat dengan Riple AI',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/riple', 'GET', values, cdn);
  }
};
