'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Anime Quote Card",
  category: "Canvas",
  path: "/api/canvas/anime-quotes",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat gambar quote anime custom dengan karakter pilihan (1-10 / nama karakter)",
  parameters: [{"name":"text","required":true,"example":"Semua manusia hanyalah alat"},{"name":"username","required":false,"example":"- Ayanokoji"},{"name":"background","required":false,"example":"10","description":"pilihan: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, l, gojo, yuji, denji, thorfin, naruto, light, higuruma, elina, ayanokoji"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/canvas/anime-quotes", 'GET', values, cdn);
  }
};
