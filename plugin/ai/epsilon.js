'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Epsilon',
  category: 'Ai',
  path: '/api/ai/epsilon',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Academic paper search with Epsilon AI',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/epsilon', 'GET', values, cdn);
  }
};
