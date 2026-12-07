'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'MagicStudio',
  category: 'Ai',
  path: '/api/ai/magicstudio',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Generate AI images menggunakan MagicStudio',
  parameters: [{"name": "prompt", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/magicstudio', 'GET', values, cdn);
  }
};
