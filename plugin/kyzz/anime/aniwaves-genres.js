'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Aniwaves Genres List",
  category: "Anime",
  path: "/api/anime/aniwaves/genres",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan seluruh daftar genre yang tersedia di Aniwaves",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/aniwaves/genres", 'GET', values, cdn);
  }
};
