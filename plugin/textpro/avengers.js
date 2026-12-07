'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Avengers',
  category: 'Textpro',
  path: '/api/textpro/avengers',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Membuat text gambar avengers dengan dua teks',
  parameters: [{"name": "text1", "required": true}, {"name": "text2", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/textpro/avengers', 'GET', values, cdn);
  }
};
