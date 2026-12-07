'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Mangasusu Latest Updates",
  category: "Manga",
  path: "/api/manga/mangasusu/latest",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan daftar rilis komik, manga, manhwa terbaru dari Mangasusu",
  parameters: [{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/manga/mangasusu/latest", 'GET', values, cdn);
  }
};
