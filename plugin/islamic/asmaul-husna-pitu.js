'use strict';
const { proxyPitucode } = require('../../lib/pitucodeProxy');

module.exports = {
  name: 'Asmaul Husna',
  category: 'Islamic',
  path: '/api/islamic/asmaul-husna-v3',
  method: 'GET',
  premium: false,
  source: 'pitucode',
  description: 'Daftar 99 Asmaul Husna beserta arti.',
  parameters: [
    { name: 'key', required: false, description: 'Nomor index (1-99), kosongkan untuk random' },
  ],
  async run({ values }) {
    return proxyPitucode('/islami/asmaulhusna', values);
  },
};
