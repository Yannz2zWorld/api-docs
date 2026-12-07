'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Turboseek',
  category: 'Ai',
  path: '/api/ai/turboseek',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Chat dengan Turboseek AI',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/turboseek', 'GET', values, cdn);
  }
};
