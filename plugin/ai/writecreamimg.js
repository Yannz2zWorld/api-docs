'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Write Cream Image',
  category: 'Ai',
  path: '/api/ai/writecreamimg',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Generate AI images with various aspect ratios',
  parameters: [{"name": "prompt", "required": true}, {"name": "ratio", "required": false}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/writecreamimg', 'GET', values, cdn);
  }
};
