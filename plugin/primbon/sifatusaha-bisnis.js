'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Sifat Usaha Bisnis',
  category: 'Primbon',
  path: '/api/primbon/sifatusaha-bisnis',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Menganalisis sifat dan karakter usaha/bisnis berdasarkan tanggal lahir',
  parameters: [{"name": "tanggal", "required": true}, {"name": "bulan", "required": true}, {"name": "tahun", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/primbon/sifatusaha-bisnis', 'GET', values, cdn);
  }
};
