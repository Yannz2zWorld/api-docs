'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'CNBC Indonesia',
  category: 'Berita',
  path: '/api/berita/cnbcindonesia',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Mendapatkan berita terbaru dari CNBC Indonesia',
  parameters: [],
  async run({ values, cdn }) {
    return proxyNexray('/berita/cnbcindonesia', 'GET', values, cdn);
  }
};
