'use strict';
const { proxyPitucode } = require('../../lib/pitucodeProxy');

module.exports = {
  name: 'List Kota Sholat',
  category: 'Islamic',
  path: '/api/islamic/listkota',
  method: 'GET',
  premium: false,
  source: 'pitucode',
  description: 'Daftar kota yang tersedia untuk jadwal sholat.',
  parameters: [],
  async run({ values }) {
    return proxyPitucode('/islami/listkota', values);
  },
};
