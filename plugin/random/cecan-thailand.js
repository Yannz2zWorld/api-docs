'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Cecan Thailand',
  category: 'Random',
  path: '/api/random/cecan/thailand',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Mendapatkan gambar random cecan Thailand',
  parameters: [],
  async run({ values, cdn }) {
    return proxyNexray('/random/cecan/thailand', 'GET', values, cdn);
  }
};
