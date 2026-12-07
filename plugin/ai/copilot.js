'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Copilot',
  category: 'Ai',
  path: '/api/ai/copilot',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Chat dengan Copilot AI',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/copilot', 'GET', values, cdn);
  }
};
