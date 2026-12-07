'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Sologo',
  category: 'Ai',
  path: '/api/ai/sologo',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Generate logo',
  parameters: [{"name": "prompt", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/sologo', 'GET', values, cdn);
  }
};
