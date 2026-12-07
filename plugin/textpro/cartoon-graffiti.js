'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Cartoon Graffiti',
  category: 'Textpro',
  path: '/api/textpro/cartoon-graffiti',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Membuat efek teks cartoon graffiti style',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/textpro/cartoon-graffiti', 'GET', values, cdn);
  }
};
