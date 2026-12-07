'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "9Anime Home",
  category: "Anime",
  path: "/api/anime/9anime/home",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan daftar anime terbaru dan spotlight dari 9Anime",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/9anime/home", 'GET', values, cdn);
  }
};
