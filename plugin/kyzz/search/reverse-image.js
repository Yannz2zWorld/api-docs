'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Reverse Image Search",
  category: "Search",
  path: "/api/search/reverse-image",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari semua tempat sebuah gambar muncul di internet via TinEye (domain, backlink, tanggal crawl, dimensi). Hasil FULL satu halaman (gak dipotong), pakai parameter page buat lihat halaman selanjutnya",
  parameters: [{"name":"url","required":true,"example":"https://images.unsplash.com/photo-1518791841217-8f162f1e1131"},{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/search/reverse-image", 'GET', values, cdn);
  }
};
