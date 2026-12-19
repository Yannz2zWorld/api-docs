'use strict';
const { proxyPitucode } = require('../../lib/pitucodeProxy');

module.exports = {
  name: 'Heleh',
  category: 'Random',
  path: '/api/random/heleh',
  method: 'GET',
  premium: false,
  source: 'pitucode',
  description: 'Ubah teks jadi gaya "heleh".',
  parameters: [
    { name: 'query', required: true, example: 'aku suka kamu', description: 'Teks yang mau diubah' },
  ],
  async run({ values }) {
    return proxyPitucode('/random/heleh', values);
  },
};
