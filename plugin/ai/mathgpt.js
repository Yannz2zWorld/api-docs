'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'MathGPT',
  category: 'Ai',
  path: '/api/ai/mathgpt',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Chat with MathGPT for mathematical problems',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/mathgpt', 'GET', values, cdn);
  }
};
