'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "MangaKu — Home",
  category: "Manga",
  path: "/api/manga/mangaku/home",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Latest manga and chapter releases from MangaKu.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/mangaku/home', 'GET', values, cdn);
  }
};
