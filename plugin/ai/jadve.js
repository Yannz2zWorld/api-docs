'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Jadve',
  category: 'Ai',
  path: '/api/ai/jadve',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Chat with Jadve AI',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/jadve', 'GET', values, cdn);
  }
};
