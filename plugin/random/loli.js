'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Loli',
  category: 'Random',
  path: '/api/random/loli',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Mendapatkan gambar random loli',
  parameters: [],
  async run({ values, cdn }) {
    return proxyNexray('/random/loli', 'GET', values, cdn);
  }
};
