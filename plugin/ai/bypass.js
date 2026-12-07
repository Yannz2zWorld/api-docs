'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Bypass',
  category: 'Ai',
  path: '/api/ai/bypass',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'AI content humanizer / bypass AI detection',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/bypass', 'GET', values, cdn);
  }
};
