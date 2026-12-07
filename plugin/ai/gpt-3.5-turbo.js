'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'GPT-3.5 Turbo',
  category: 'Ai',
  path: '/api/ai/gpt-3.5-turbo',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Chat with GPT-3.5 Turbo',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/gpt-3.5-turbo', 'GET', values, cdn);
  }
};
