'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'GLM',
  category: 'Ai',
  path: '/api/ai/glm',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Chat with GLM AI',
  parameters: [{"name": "text", "required": true}, {"name": "model", "required": false}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/glm', 'GET', values, cdn);
  }
};
