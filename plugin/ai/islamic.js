'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Islamic',
  category: 'Ai',
  path: '/api/ai/islamic',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Chat dengan AI tentang Islam',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/islamic', 'GET', values, cdn);
  }
};
