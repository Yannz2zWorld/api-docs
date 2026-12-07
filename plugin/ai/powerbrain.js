'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'PowerBrain',
  category: 'Ai',
  path: '/api/ai/powerbrain',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Chat dengan PowerBrain AI',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/powerbrain', 'GET', values, cdn);
  }
};
