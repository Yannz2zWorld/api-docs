'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Free Fire News',
  category: 'Berita',
  path: '/api/berita/ffnews',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Dapatkan berita informasi Free Fire',
  parameters: [],
  async run({ values, cdn }) {
    return proxyNexray('/berita/ffnews', 'GET', values, cdn);
  }
};
