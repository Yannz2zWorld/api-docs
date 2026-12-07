'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Zahanat',
  category: 'Ai',
  path: '/api/ai/zahanat',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Chat dengan Zahanat AI',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/zahanat', 'GET', values, cdn);
  }
};
