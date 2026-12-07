'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Dolphin',
  category: 'Ai',
  path: '/api/ai/dolphin',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Berkomunikasi dengan Dolphin AI dengan pilihan template',
  parameters: [{"name": "text", "required": true}, {"name": "template", "required": false}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/dolphin', 'GET', values, cdn);
  }
};
