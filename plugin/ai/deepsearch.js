'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'DeepSearch',
  category: 'Ai',
  path: '/api/ai/deepsearch',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Deep search with AI research assistant',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/deepsearch', 'GET', values, cdn);
  }
};
