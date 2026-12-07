'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Lyrics',
  category: 'Search',
  path: '/api/search/lyrics',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Cari lirik lagu berdasarkan judul',
  parameters: [{"name": "q", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/search/lyrics', 'GET', values, cdn);
  }
};
