'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Claude',
  category: 'Ai',
  path: '/api/ai/claude',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Chat dengan Claude AI',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/claude', 'GET', values, cdn);
  }
};
