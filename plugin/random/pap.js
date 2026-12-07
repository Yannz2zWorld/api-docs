'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Pap',
  category: 'Random',
  path: '/api/random/pap',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Mendapatkan gambar Pap',
  parameters: [],
  async run({ values, cdn }) {
    return proxyNexray('/random/pap', 'GET', values, cdn);
  }
};
