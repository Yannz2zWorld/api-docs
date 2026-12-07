'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Kecocokan Nama Pasangan',
  category: 'Primbon',
  path: '/api/primbon/pasangan',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Cek kecocokan jodoh berdasarkan nama pasangan menggunakan metode numerologi.',
  parameters: [{"name": "nama1", "required": true}, {"name": "nama2", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/primbon/pasangan', 'GET', values, cdn);
  }
};
