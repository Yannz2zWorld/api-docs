'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Antara',
  category: 'Berita',
  path: '/api/berita/antara',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Mendapatkan berita terbaru dari Antara News',
  parameters: [],
  async run({ values, cdn }) {
    return proxyNexray('/berita/antara', 'GET', values, cdn);
  }
};
