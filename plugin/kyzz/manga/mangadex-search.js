'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "MangaDex Search",
  category: "Manga",
  path: "/api/manga/mangadex/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari judul manga di MangaDex berdasarkan judul atau kata kunci",
  parameters: [{"name":"query","required":true,"example":"Solo Leveling"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/manga/mangadex/search", 'GET', values, cdn);
  }
};
