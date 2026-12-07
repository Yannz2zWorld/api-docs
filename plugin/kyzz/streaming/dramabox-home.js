'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "DramaBox Home",
  category: "Streaming",
  path: "/api/streaming/dramabox/home",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan konten beranda DramaBox: banner populer, seksi Untukmu, serta daftar seluruh kategori drama pendek",
  parameters: [{"name":"locale","required":false,"example":"in","description":"pilihan: in, en, zhHans, ko, zh, es, ja, de, fr, pt, ar, th, tl, vi, it, tr, pl"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/dramabox/home", 'GET', values, cdn);
  }
};
