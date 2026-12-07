'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Graffiti v5',
  category: 'Textpro',
  path: '/api/textpro/v5/graffiti',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Membuat efek teks graffiti v5 style',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/textpro/v5/graffiti', 'GET', values, cdn);
  }
};
