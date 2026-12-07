'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Muslim',
  category: 'Ai',
  path: '/api/ai/muslim',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Chat dengan AI tentang Islam',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/muslim', 'GET', values, cdn);
  }
};
