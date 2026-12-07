'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'ChatGPT',
  category: 'Ai',
  path: '/api/ai/chatgpt',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Chat dengan ChatGPT',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/chatgpt', 'GET', values, cdn);
  }
};
