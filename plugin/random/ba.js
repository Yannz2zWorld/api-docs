'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Blue-Archive',
  category: 'Random',
  path: '/api/random/ba',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Mendapatkan gambar random',
  parameters: [],
  async run({ values, cdn }) {
    return proxyNexray('/random/ba', 'GET', values, cdn);
  }
};
