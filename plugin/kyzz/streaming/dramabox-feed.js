'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "DramaBox Feed & Ranking",
  category: "Streaming",
  path: "/api/streaming/dramabox/feed",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan daftar drama pendek DramaBox per feed section: top-hits (Terpopuler), trending (Sedang Tren), must-sees (Wajib Tonton), hidden-gems (Drama Menarik)",
  parameters: [{"name":"position","required":false,"example":"top-hits","description":"pilihan: top-hits, trending, must-sees, hidden-gems"},{"name":"page","required":false,"example":"1"},{"name":"locale","required":false,"example":"in","description":"pilihan: in, en, zhHans, ko, zh, es, ja, de, fr, pt, ar, th, tl, vi, it, tr, pl"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/dramabox/feed", 'GET', values, cdn);
  }
};
