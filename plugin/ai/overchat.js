'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Overchat',
  category: 'Ai',
  path: '/api/ai/overchat',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Chat dengan Overchat AI',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/overchat', 'GET', values, cdn);
  }
};
