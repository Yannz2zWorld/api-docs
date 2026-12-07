'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "DramaBox Browse Kategori",
  category: "Streaming",
  path: "/api/streaming/dramabox/browse",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Jelajahi katalog drama pendek DramaBox berdasarkan ID kategori dan halaman (kosongkan category_id untuk semua drama + daftar kategori)",
  parameters: [{"name":"category_id","required":false,"example":"449"},{"name":"page","required":false,"example":"1"},{"name":"locale","required":false,"example":"in","description":"pilihan: in, en, zhHans, ko, zh, es, ja, de, fr, pt, ar, th, tl, vi, it, tr, pl"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/dramabox/browse", 'GET', values, cdn);
  }
};
