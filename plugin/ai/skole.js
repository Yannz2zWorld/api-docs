'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Skole',
  category: 'Ai',
  path: '/api/ai/skole',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Chat dengan Skole AI untuk pembelajaran',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/skole', 'GET', values, cdn);
  }
};
