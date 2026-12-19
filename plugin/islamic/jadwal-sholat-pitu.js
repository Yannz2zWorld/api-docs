'use strict';
const { proxyPitucode } = require('../../lib/pitucodeProxy');

module.exports = {
  name: 'Jadwal Sholat',
  category: 'Islamic',
  path: '/api/islamic/jadwal-sholat-v2',
  method: 'GET',
  premium: false,
  source: 'pitucode',
  description: 'Jadwal sholat hari ini berdasarkan kota.',
  parameters: [
    { name: 'kota', required: true, example: 'KOTA JAKARTA', description: 'Nama kota (gunakan listkota untuk daftar kota)' },
  ],
  async run({ values }) {
    return proxyPitucode('/islami/jadwalsholat', values);
  },
};
