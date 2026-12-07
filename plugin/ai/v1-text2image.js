'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Text to Image v1',
  category: 'Ai',
  path: '/api/ai/v1/text2image',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Generate image from text prompt using AI',
  parameters: [{"name": "prompt", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/v1/text2image', 'GET', values, cdn);
  }
};
