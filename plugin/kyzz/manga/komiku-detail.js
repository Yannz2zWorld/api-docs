'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Komiku Detail",
  category: "Manga",
  path: "/api/manga/komiku/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Detail komik & daftar chapter di Komiku",
  parameters: [{"name":"slug","required":true,"example":"naruto-konohas-story-the-steam-ninja-scrolls"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/manga/komiku/detail", 'GET', values, cdn);
  }
};
