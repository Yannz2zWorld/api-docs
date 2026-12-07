'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Nowtech',
  category: 'Ai',
  path: '/api/ai/nowtech',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Chat dengan Nowtech AI',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/nowtech', 'GET', values, cdn);
  }
};
