'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'JKT48',
  category: 'Berita',
  path: '/api/berita/jkt48',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Mendapatkan berita terbaru dari JKT48',
  parameters: [],
  async run({ values, cdn }) {
    return proxyNexray('/berita/jkt48', 'GET', values, cdn);
  }
};
