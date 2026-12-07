'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Morphic',
  category: 'Ai',
  path: '/api/ai/morphic',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Chat dengan Morphic AI',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/morphic', 'GET', values, cdn);
  }
};
