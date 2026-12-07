'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Suno',
  category: 'Ai',
  path: '/api/ai/suno',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Generate music using Suno AI',
  parameters: [{"name": "prompt", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/suno', 'GET', values, cdn);
  }
};
