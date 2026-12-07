'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Lumin',
  category: 'Ai',
  path: '/api/ai/lumin',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Chat dengan Lumin AI',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/lumin', 'GET', values, cdn);
  }
};
