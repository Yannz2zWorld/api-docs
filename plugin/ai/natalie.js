'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Natalie',
  category: 'Ai',
  path: '/api/ai/natalie',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Chat with Natalie AI',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/Natalie', 'GET', values, cdn);
  }
};
