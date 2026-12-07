'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Anichin Series",
  category: "Anime",
  path: "/api/anime/anichin/series",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Daftar seri donghua dengan filter status, tipe, subtitle, dan urutan",
  parameters: [{"name":"status","required":false,"description":"pilihan: ongoing, completed, upcoming, hiatus"},{"name":"type","required":false,"description":"pilihan: donghua, anime, ova, movie, ona, special, bd, music, live action"},{"name":"sub","required":false,"description":"pilihan: sub, dub, raw"},{"name":"order","required":false,"example":"popular","description":"pilihan: popular, rating, title, titlereverse, update, latest"},{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/anichin/series", 'GET', values, cdn);
  }
};
