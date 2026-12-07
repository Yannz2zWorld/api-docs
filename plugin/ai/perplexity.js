'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Perplexity',
  category: 'Ai',
  path: '/api/ai/perplexity',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Chat dengan Perplexity AI',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/perplexity', 'GET', values, cdn);
  }
};
