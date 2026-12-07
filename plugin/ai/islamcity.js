'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'IslamCity',
  category: 'Ai',
  path: '/api/ai/islamcity',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Chat dengan IslamCity AI tentang keislaman',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/islamcity', 'GET', values, cdn);
  }
};
