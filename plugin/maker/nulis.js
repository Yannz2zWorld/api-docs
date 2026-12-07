'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Nulis',
  category: 'Maker',
  path: '/api/maker/nulis',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Membuat gambar tulisan dengan gaya buku tulis',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/maker/nulis', 'GET', values, cdn);
  }
};
