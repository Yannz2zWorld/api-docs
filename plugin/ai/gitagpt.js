'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'GitaGPT',
  category: 'Ai',
  path: '/api/ai/gitagpt',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Tanya jawab dengan GitaGPT',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/gitagpt', 'GET', values, cdn);
  }
};
