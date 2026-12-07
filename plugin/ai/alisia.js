'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Alisia',
  category: 'Ai',
  path: '/api/ai/alisia',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Chat dengan Alisia AI',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/alisia', 'GET', values, cdn);
  }
};
