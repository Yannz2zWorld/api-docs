'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Pornhub',
  category: 'Textpro',
  path: '/api/textpro/pornhub',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Membuat text gambar pornhub dengan dua teks',
  parameters: [{"name": "text1", "required": true}, {"name": "text2", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/textpro/pornhub', 'GET', values, cdn);
  }
};
