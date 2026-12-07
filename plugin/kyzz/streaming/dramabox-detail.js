'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "DramaBox Detail",
  category: "Streaming",
  path: "/api/streaming/dramabox/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil detail lengkap drama DramaBox, daftar seluruh episode (FREE/VIP), link stream, rekomendasi, dan kategori",
  parameters: [{"name":"drama_id","required":true,"example":"41000119953"},{"name":"locale","required":false,"example":"in","description":"pilihan: in, en, zhHans, ko, zh, es, ja, de, fr, pt, ar, th, tl, vi, it, tr, pl"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/dramabox/detail", 'GET', values, cdn);
  }
};
