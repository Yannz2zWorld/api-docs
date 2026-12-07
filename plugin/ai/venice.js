'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Venice',
  category: 'Ai',
  path: '/api/ai/venice',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Chat dengan Venice AI',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/venice', 'GET', values, cdn);
  }
};
