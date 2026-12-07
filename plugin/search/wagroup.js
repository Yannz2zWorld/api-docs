'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: 'WA Group Search',
  category: 'Search',
  path: '/api/search/wagroup',
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: 'Cari grup WhatsApp publik berdasarkan kata kunci',
  parameters: [
    { name: 'query', required: true, description: 'kata kunci pencarian' },
    { name: 'page', required: false, description: 'halaman (default 1)' }
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/search/wagroup', 'GET', values, cdn);
  }
};
