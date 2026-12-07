'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'LlamaCoder',
  category: 'Ai',
  path: '/api/ai/llamacoder',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Chat with LlamaCoder AI',
  parameters: [{"name": "text", "required": true}, {"name": "model", "required": false}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/llamacoder', 'GET', values, cdn);
  }
};
