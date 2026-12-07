'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Cek Potensi Penyakit',
  category: 'Primbon',
  path: '/api/primbon/penyakit',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Cek potensi penyakit berdasarkan tanggal lahir dengan metode Pitagoras',
  parameters: [{"name": "tanggal", "required": true}, {"name": "bulan", "required": true}, {"name": "tahun", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/primbon/penyakit', 'GET', values, cdn);
  }
};
