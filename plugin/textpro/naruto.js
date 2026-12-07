'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Naruto',
  category: 'Textpro',
  path: '/api/textpro/naruto',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Membuat efek teks naruto style',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/textpro/naruto', 'GET', values, cdn);
  }
};
