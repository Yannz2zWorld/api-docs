'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "MangaDex Home",
  category: "Manga",
  path: "/api/manga/mangadex/home",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan daftar manga populer, chapter terbaru, dan rilisan terbaru di MangaDex",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/manga/mangadex/home", 'GET', values, cdn);
  }
};
