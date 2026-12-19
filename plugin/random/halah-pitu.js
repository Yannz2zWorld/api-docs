'use strict';
const { proxyPitucode } = require('../../lib/pitucodeProxy');

module.exports = {
  name: 'Halah',
  category: 'Random',
  path: '/api/random/halah',
  method: 'GET',
  premium: false,
  source: 'pitucode',
  description: 'Ubah teks jadi gaya "halah".',
  parameters: [
    { name: 'query', required: true, example: 'kamu kenapa', description: 'Teks yang mau diubah' },
  ],
  async run({ values }) {
    return proxyPitucode('/random/halah', values);
  },
};
