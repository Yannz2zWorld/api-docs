'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'DeepSeek',
  category: 'Ai',
  path: '/api/ai/deepseek',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Chat dengan DeepSeek',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/deepseek', 'GET', values, cdn);
  }
};
