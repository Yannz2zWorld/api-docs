'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Webtoon Search",
  category: "Manga",
  path: "/api/manga/webtoon/search-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Cari judul webtoon berdasarkan keyword. Mengembalikan hasil dari webtoon resmi dan canvas.",
  parameters: [{"name":"query","required":true,"example":"incandescent bloom","description":"Kata kunci pencarian judul webtoon, misal: incandescent bloom"},{"name":"page","required":true,"example":"1","description":"Nomor halaman hasil pencarian (default: 1)"}],
  async run({ values, cdn }) {
    return proxyDinonic("/komik/webtoon/search", 'GET', values, cdn);
  }
};
