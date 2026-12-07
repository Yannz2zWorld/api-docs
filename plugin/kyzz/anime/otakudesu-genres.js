'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Otakudesu Genres",
  category: "Anime",
  path: "/api/anime/otakudesu/genres",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan seluruh daftar kategori genre anime di Otakudesu",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/otakudesu/genres", 'GET', values, cdn);
  }
};
