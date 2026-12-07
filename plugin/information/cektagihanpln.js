'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Cek-Tagihan-Listrik-PLN',
  category: 'Information',
  path: '/api/information/cektagihanpln',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Cek tagihan listrik PLN berdasarkan nomor pelanggan',
  parameters: [{"name": "nopel", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/information/cektagihanpln', 'GET', values, cdn);
  }
};
