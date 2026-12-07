'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'CNN',
  category: 'Berita',
  path: '/api/berita/cnn',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Mendapatkan berita terbaru dari CNN',
  parameters: [],
  async run({ values, cdn }) {
    return proxyNexray('/berita/cnn', 'GET', values, cdn);
  }
};
