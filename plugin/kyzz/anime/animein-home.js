'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "AnimeIn Home",
  category: "Anime",
  path: "/api/anime/animein/home",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Beranda AnimeIn",
  parameters: [{"name":"day","required":false,"example":"KAMIS","description":"pilihan: SENIN, SELASA, RABU, KAMIS, JUMAT, SABTU, MINGGU"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/animein/home", 'GET', values, cdn);
  }
};
