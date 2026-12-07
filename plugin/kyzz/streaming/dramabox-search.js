'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "DramaBox Search",
  category: "Streaming",
  path: "/api/streaming/dramabox/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari drama pendek di DramaBox berdasarkan kata kunci judul beserta daftar drama serupa",
  parameters: [{"name":"query","required":true,"example":"cinta"},{"name":"page","required":false,"example":"1"},{"name":"locale","required":false,"example":"in","description":"pilihan: in, en, zhHans, ko, zh, es, ja, de, fr, pt, ar, th, tl, vi, it, tr, pl"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/dramabox/search", 'GET', values, cdn);
  }
};
