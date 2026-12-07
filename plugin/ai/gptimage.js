'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'GPT Image',
  category: 'Ai',
  path: '/api/ai/gptimage',
  method: 'POST',
  premium: false,
  source: 'nexray',
  description: 'Edit image using GPT Vision with prompt',
  parameters: [{"name": "image", "required": true}, {"name": "param", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/gptimage', 'POST', values, cdn);
  }
};
