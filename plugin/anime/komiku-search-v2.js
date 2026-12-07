'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Komiku Search",
  category: "Anime",
  path: "/api/anime/komiku/search-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Cari komik berdasarkan judul.",
  parameters: [{"name":"q","required":true,"example":"naruto","description":"Kata kunci pencarian komik"},{"name":"page","required":true,"example":"1","description":"Nomor halaman"}],
  async run({ values, cdn }) {
    return proxyDinonic("/komik/komiku/search", 'GET', values, cdn);
  }
};
