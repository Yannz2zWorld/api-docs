'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Jeeves',
  category: 'Ai',
  path: '/api/ai/jeeves',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Chat dengan Jeeves AI',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/jeeves', 'GET', values, cdn);
  }
};
