'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Cecan Indonesia',
  category: 'Random',
  path: '/api/random/cecan/indonesia',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Mendapatkan gambar random cecan Indonesia',
  parameters: [],
  async run({ values, cdn }) {
    return proxyNexray('/random/cecan/indonesia', 'GET', values, cdn);
  }
};
