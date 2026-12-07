'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Kompas',
  category: 'Berita',
  path: '/api/berita/kompas',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Mendapatkan berita terbaru dari Kompas',
  parameters: [],
  async run({ values, cdn }) {
    return proxyNexray('/berita/kompas', 'GET', values, cdn);
  }
};
