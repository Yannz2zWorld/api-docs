'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Mangasusu Search",
  category: "Manga",
  path: "/api/manga/mangasusu/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari komik, manga, manhwa berdasarkan query di Mangasusu",
  parameters: [{"name":"query","required":true,"example":"secret"},{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/manga/mangasusu/search", 'GET', values, cdn);
  }
};
