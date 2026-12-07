'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Painting',
  category: 'Textpro',
  path: '/api/textpro/painting',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Membuat text gambar painting dengan dua teks',
  parameters: [{"name": "text1", "required": true}, {"name": "text2", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/textpro/painting', 'GET', values, cdn);
  }
};
