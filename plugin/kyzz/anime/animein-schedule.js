'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "AnimeIn Schedule",
  category: "Anime",
  path: "/api/anime/animein/schedule",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Jadwal rilis anime",
  parameters: [{"name":"day","required":false,"example":"SENIN","description":"pilihan: SENIN, SELASA, RABU, KAMIS, JUMAT, SABTU, MINGGU"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/animein/schedule", 'GET', values, cdn);
  }
};
