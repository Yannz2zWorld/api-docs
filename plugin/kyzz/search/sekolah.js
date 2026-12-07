'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Data Sekolah",
  category: "Search",
  path: "/api/search/sekolah",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari data sekolah (nama, NPSN, akreditasi, alamat) dari Kemendikdasmen",
  parameters: [{"name":"q","required":true,"example":"tempe"},{"name":"limit","required":false,"example":"20"},{"name":"page","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/search/sekolah", 'GET', values, cdn);
  }
};
