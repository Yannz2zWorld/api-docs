'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Dgaf',
  category: 'Ai',
  path: '/api/ai/dgaf',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Chat with Dgaf AI',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/dgaf', 'GET', values, cdn);
  }
};
