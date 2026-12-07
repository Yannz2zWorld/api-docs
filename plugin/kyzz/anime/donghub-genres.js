'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Donghub Genres",
  category: "Anime",
  path: "/api/anime/donghub/genres",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan semua daftar genre yang tersedia di Donghub",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/donghub/genres", 'GET', values, cdn);
  }
};
