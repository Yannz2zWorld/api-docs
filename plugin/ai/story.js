'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Story',
  category: 'Ai',
  path: '/api/ai/story',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Generate stories from prompts with customizable parameters',
  parameters: [{"name": "prompt", "required": true}, {"name": "mode", "required": false}, {"name": "length", "required": false}, {"name": "creative", "required": false}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/story', 'GET', values, cdn);
  }
};
