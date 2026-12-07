'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Grammar Check',
  category: 'Ai',
  path: '/api/ai/grammarcheck',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Check and correct grammar',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/grammarcheck', 'GET', values, cdn);
  }
};
