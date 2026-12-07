'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Suara',
  category: 'Berita',
  path: '/api/berita/suara',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Mendapatkan berita terbaru dari Suara',
  parameters: [],
  async run({ values, cdn }) {
    return proxyNexray('/berita/suara', 'GET', values, cdn);
  }
};
