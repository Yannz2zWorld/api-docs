'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Duck',
  category: 'Ai',
  path: '/api/ai/duck',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Chat with Duck AI',
  parameters: [{"name": "text", "required": true}, {"name": "model", "required": false}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/duck', 'GET', values, cdn);
  }
};
