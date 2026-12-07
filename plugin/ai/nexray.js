'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'NexRay',
  category: 'Ai',
  path: '/api/ai/nexray',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Chat dengan NexRay AI',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/nexray', 'GET', values, cdn);
  }
};
