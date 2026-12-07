'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Image to Prompt',
  category: 'Ai',
  path: '/api/ai/image2prompt',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Generate prompt from image',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/image2prompt', 'GET', values, cdn);
  }
};
