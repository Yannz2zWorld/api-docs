'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'MLBB News',
  category: 'Berita',
  path: '/api/berita/mlbb',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Dapatkan berita terbaru Mobile Legends',
  parameters: [],
  async run({ values, cdn }) {
    return proxyNexray('/berita/mlbb', 'GET', values, cdn);
  }
};
