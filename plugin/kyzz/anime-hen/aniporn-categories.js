'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "AniPorn Categories List",
  category: "Anime Hen",
  path: "/api/anime-hen/aniporn/categories",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan seluruh daftar 160+ kategori & preview video teratas AniPorn",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime-hen/aniporn/categories", 'GET', values, cdn);
  }
};
