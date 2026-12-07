'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Rejeki Hoki Weton',
  category: 'Primbon',
  path: '/api/primbon/rejekihoki-weton',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Ramalan rejeki dan hoki berdasarkan weton kelahiran Jawa',
  parameters: [{"name": "tanggal", "required": true}, {"name": "bulan", "required": true}, {"name": "tahun", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/primbon/rejekihoki-weton', 'GET', values, cdn);
  }
};
