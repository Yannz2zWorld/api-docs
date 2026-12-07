'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "MangaDex Popular",
  category: "Manga",
  path: "/api/manga/mangadex/popular",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan daftar manga paling populer berdasarkan jumlah pengikut di MangaDex",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/manga/mangadex/popular", 'GET', values, cdn);
  }
};
