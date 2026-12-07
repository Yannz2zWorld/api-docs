'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "MAL Manga Detail",
  category: "Anime",
  path: "/api/anime/mal/manga-detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Detail lengkap manga berdasarkan MAL ID",
  parameters: [{"name":"id","required":true,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/mal/manga-detail", 'GET', values, cdn);
  }
};
