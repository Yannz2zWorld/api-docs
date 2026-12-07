'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'BlackPink',
  category: 'Textpro',
  path: '/api/textpro/blackpink',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Membuat efek teks blackpink style',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/textpro/blackpink', 'GET', values, cdn);
  }
};
