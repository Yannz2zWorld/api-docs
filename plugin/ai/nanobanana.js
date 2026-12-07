'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Nano Banana',
  category: 'Ai',
  path: '/api/ai/nanobanana',
  method: 'POST',
  premium: false,
  source: 'nexray',
  description: 'Modify image based on prompt using Nano Banana model.',
  parameters: [{"name": "image", "required": true}, {"name": "param", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/nanobanana', 'POST', values, cdn);
  }
};
