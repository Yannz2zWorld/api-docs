'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Heck',
  category: 'Ai',
  path: '/api/ai/heck',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Chat dengan Heck AI menggunakan berbagai model',
  parameters: [{"name": "text", "required": true}, {"name": "model", "required": false}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/heck', 'GET', values, cdn);
  }
};
