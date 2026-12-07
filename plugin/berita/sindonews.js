'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Sindo News',
  category: 'Berita',
  path: '/api/berita/sindonews',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Mendapatkan berita terbaru dari SindoNews',
  parameters: [],
  async run({ values, cdn }) {
    return proxyNexray('/berita/sindonews', 'GET', values, cdn);
  }
};
