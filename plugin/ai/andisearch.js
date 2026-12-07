'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Andisearch',
  category: 'Ai',
  path: '/api/ai/andisearch',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Chat dengan Andisearch AI',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/andisearch', 'GET', values, cdn);
  }
};
