'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'NIK Parse',
  category: 'Tools',
  path: '/api/tools/nikparse',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Parse Nomor Induk Kependudukan (NIK) KTP untuk mendapatkan informasi wilayah, jenis kelamin, tanggal lahir, dan informasi tambahan',
  parameters: [{"name": "nik", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/nikparse', 'GET', values, cdn);
  }
};
