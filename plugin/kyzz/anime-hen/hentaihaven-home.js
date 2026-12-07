'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Hentai Haven Home",
  category: "Anime Hen",
  path: "/api/anime-hen/hentaihaven/home",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil konten episode terbaru dan daftar genre dari Hentai Haven",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime-hen/hentaihaven/home", 'GET', values, cdn);
  }
};
