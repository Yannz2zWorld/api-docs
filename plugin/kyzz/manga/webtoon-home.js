'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Webtoon Home",
  category: "Manga",
  path: "/api/manga/webtoon/home",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil semua komik Webtoon Originals untuk 7 hari sekaligus (Senin-Minggu)",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/manga/webtoon/home", 'GET', values, cdn);
  }
};
