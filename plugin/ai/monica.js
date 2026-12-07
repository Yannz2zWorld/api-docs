'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Monica',
  category: 'Ai',
  path: '/api/ai/monica',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Chat dengan Monica AI',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/monica', 'GET', values, cdn);
  }
};
