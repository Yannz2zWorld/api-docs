'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "AniPorn Search Video",
  category: "Anime Hen",
  path: "/api/anime-hen/aniporn/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari video hentai anime di AniPorn berdasarkan kata kunci",
  parameters: [{"name":"query","required":true,"example":"school"},{"name":"page","required":false,"example":"1"},{"name":"count","required":false,"example":"30","description":"pilihan: 10, 20, 30, 40, 50, 60"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime-hen/aniporn/search", 'GET', values, cdn);
  }
};
