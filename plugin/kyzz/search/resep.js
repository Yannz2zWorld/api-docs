'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Resep Masakan V2",
  category: "Search",
  path: "/api/search/resep-v2",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari resep makanan di Cookpad",
  parameters: [{"name":"query","required":true,"example":"nasi goreng"},{"name":"page","required":false,"example":"1","description":"pilihan: 1, 2, 3, 4, 5"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/search/resep", 'GET', values, cdn);
  }
};
