'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Kusonime Genres",
  category: "Anime",
  path: "/api/anime/kusonime/genres",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan seluruh daftar genre yang tersedia di Kusonime",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/kusonime/genres", 'GET', values, cdn);
  }
};
