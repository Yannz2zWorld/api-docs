'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Kimi',
  category: 'Ai',
  path: '/api/ai/kimi',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Chat dengan Kimi AI',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/kimi', 'GET', values, cdn);
  }
};
