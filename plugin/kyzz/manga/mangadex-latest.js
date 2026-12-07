'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "MangaDex Latest",
  category: "Manga",
  path: "/api/manga/mangadex/latest",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan update chapter manga terbaru di MangaDex",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/manga/mangadex/latest", 'GET', values, cdn);
  }
};
