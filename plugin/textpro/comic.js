'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Comic',
  category: 'Textpro',
  path: '/api/textpro/comic',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Membuat efek teks comic style',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/textpro/comic', 'GET', values, cdn);
  }
};
