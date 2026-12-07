'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Felo',
  category: 'Ai',
  path: '/api/ai/felo',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Chat dengan Felo AI',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/felo', 'GET', values, cdn);
  }
};
