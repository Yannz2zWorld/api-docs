'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Keikomik Genres",
  category: "Manga",
  path: "/api/manga/keikomik/genres",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil daftar lengkap genre komik yang tersedia di Keikomik",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/manga/keikomik/genres", 'GET', values, cdn);
  }
};
