'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Webtoon Home",
  category: "Manga",
  path: "/api/manga/webtoon/home-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Ambil data homepage Webtoon: trending, populer, serial terbaru, jadwal harian, genre, dan creator.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyDinonic("/komik/webtoon/home", 'GET', values, cdn);
  }
};
