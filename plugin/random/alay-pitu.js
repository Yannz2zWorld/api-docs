'use strict';
const { proxyPitucode } = require('../../lib/pitucodeProxy');

module.exports = {
  name: 'Teks Alay',
  category: 'Random',
  path: '/api/random/alay',
  method: 'GET',
  premium: false,
  source: 'pitucode',
  description: 'Ubah teks jadi tulisan alay.',
  parameters: [
    { name: 'query', required: true, example: 'halo dunia', description: 'Teks yang mau dialay-in' },
  ],
  async run({ values }) {
    return proxyPitucode('/random/alay', values);
  },
};
