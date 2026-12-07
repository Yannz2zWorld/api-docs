'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'OpenAI',
  category: 'Ai',
  path: '/api/ai/openai',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Chat dengan OpenAI',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/openai', 'GET', values, cdn);
  }
};
