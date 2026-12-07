'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Merdeka',
  category: 'Berita',
  path: '/api/berita/merdeka',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Mendapatkan berita terbaru dari Merdeka',
  parameters: [],
  async run({ values, cdn }) {
    return proxyNexray('/berita/merdeka', 'GET', values, cdn);
  }
};
