'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Veo3',
  category: 'Ai',
  path: '/api/ai/veo3',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Generate video from image and prompt using Veo3 AI',
  parameters: [{"name": "prompt", "required": true}, {"name": "image_url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/veo3', 'GET', values, cdn);
  }
};
