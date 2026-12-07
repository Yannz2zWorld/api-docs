'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Anichin Search",
  category: "Anime",
  path: "/api/anime/anichin/search-v3",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Cari anime di Anichin berdasarkan judul.",
  parameters: [{"name":"query","required":true,"example":"naruto","description":"Kata kunci pencarian anime, misal: naruto, one piece"}],
  async run({ values, cdn }) {
    return proxyDinonic("/anime/anichin/search", 'GET', values, cdn);
  }
};
