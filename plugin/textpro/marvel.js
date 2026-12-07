'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Marvel',
  category: 'Textpro',
  path: '/api/textpro/marvel',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Membuat logo gaya Marvel dengan dua teks dan pilihan background',
  parameters: [{"name": "text1", "required": true}, {"name": "text2", "required": true}, {"name": "background", "required": false}],
  async run({ values, cdn }) {
    return proxyNexray('/textpro/marvel', 'GET', values, cdn);
  }
};
