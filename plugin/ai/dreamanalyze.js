'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Dream Analyze',
  category: 'Ai',
  path: '/api/ai/dreamanalyze',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Analisis mimpi dengan AI',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/dreamanalyze', 'GET', values, cdn);
  }
};
