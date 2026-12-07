'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Bear',
  category: 'Textpro',
  path: '/api/textpro/bear',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Membuat efek teks bear style',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/textpro/bear', 'GET', values, cdn);
  }
};
