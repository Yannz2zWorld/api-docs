'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "AniPorn Home",
  category: "Anime Hen",
  path: "/api/anime-hen/aniporn/home",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan data channel studio, kategori populer, dan kata kunci homepage AniPorn",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime-hen/aniporn/home", 'GET', values, cdn);
  }
};
