'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Anime',
  category: 'Random',
  path: '/api/random/anime',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Dapatkan gambar karakter anime yang di inginkan sesuai kategori type',
  parameters: [{"name": "type", "required": false}],
  async run({ values, cdn }) {
    return proxyNexray('/random/anime', 'GET', values, cdn);
  }
};
