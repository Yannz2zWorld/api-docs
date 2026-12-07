'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Graffiti v1',
  category: 'Textpro',
  path: '/api/textpro/v1/graffiti',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Membuat text gambar graffiti v1 dengan dua teks',
  parameters: [{"name": "text1", "required": true}, {"name": "text2", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/textpro/v1/graffiti', 'GET', values, cdn);
  }
};
