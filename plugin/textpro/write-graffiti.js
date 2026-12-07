'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Write Graffiti',
  category: 'Textpro',
  path: '/api/textpro/write-graffiti',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Membuat efek teks write graffiti style',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/textpro/write-graffiti', 'GET', values, cdn);
  }
};
