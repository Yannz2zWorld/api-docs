'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Cecan Japan',
  category: 'Random',
  path: '/api/random/cecan/japan',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Mendapatkan gambar random cecan Japan',
  parameters: [],
  async run({ values, cdn }) {
    return proxyNexray('/random/cecan/japan', 'GET', values, cdn);
  }
};
