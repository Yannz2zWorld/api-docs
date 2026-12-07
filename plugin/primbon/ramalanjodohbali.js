'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Ramalan Jodoh Bali',
  category: 'Primbon',
  path: '/api/primbon/ramalanjodohbali',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Ramalan jodoh berdasarkan metode Bali Pal Sri Sedanai',
  parameters: [{"name": "nama1", "required": true}, {"name": "tanggal1", "required": true}, {"name": "bulan1", "required": true}, {"name": "tahun1", "required": true}, {"name": "nama2", "required": true}, {"name": "tanggal2", "required": true}, {"name": "bulan2", "required": true}, {"name": "tahun2", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/primbon/ramalanjodohbali', 'GET', values, cdn);
  }
};
