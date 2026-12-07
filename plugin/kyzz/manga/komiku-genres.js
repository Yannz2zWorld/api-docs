'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Komiku Genres",
  category: "Manga",
  path: "/api/manga/komiku/genres",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil daftar genre komik yang tersedia di Komiku",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/manga/komiku/genres", 'GET', values, cdn);
  }
};
