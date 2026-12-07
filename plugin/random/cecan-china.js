'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Cecan China',
  category: 'Random',
  path: '/api/random/cecan/china',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Mendapatkan gambar random cecan China',
  parameters: [],
  async run({ values, cdn }) {
    return proxyNexray('/random/cecan/china', 'GET', values, cdn);
  }
};
