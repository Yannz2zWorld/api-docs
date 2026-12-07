'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Pavement',
  category: 'Textpro',
  path: '/api/textpro/pavement',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Membuat efek teks pavement tipography',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/textpro/pavement', 'GET', values, cdn);
  }
};
