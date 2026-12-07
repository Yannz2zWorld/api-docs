'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Dragon Ball',
  category: 'Textpro',
  path: '/api/textpro/dragonball',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Membuat efek teks dragon ball style',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/textpro/dragonball', 'GET', values, cdn);
  }
};
