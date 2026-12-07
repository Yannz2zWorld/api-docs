'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "MangaDex Random",
  category: "Manga",
  path: "/api/manga/mangadex/random",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan rekomendasi manga acak dari MangaDex",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/manga/mangadex/random", 'GET', values, cdn);
  }
};
