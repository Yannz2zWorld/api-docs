'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Cecan Korea',
  category: 'Random',
  path: '/api/random/cecan/korea',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Mendapatkan gambar random cecan Korea',
  parameters: [],
  async run({ values, cdn }) {
    return proxyNexray('/random/cecan/korea', 'GET', values, cdn);
  }
};
