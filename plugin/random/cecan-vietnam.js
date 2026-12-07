'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Cecan Vietnam',
  category: 'Random',
  path: '/api/random/cecan/vietnam',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Mendapatkan gambar random cecan Vietnam',
  parameters: [],
  async run({ values, cdn }) {
    return proxyNexray('/random/cecan/vietnam', 'GET', values, cdn);
  }
};
