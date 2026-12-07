'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Public',
  category: 'Ai',
  path: '/api/ai/public',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Chat dengan Public AI',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/public', 'GET', values, cdn);
  }
};
