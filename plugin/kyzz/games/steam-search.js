'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Steam Game Search",
  category: "Games",
  path: "/api/game/steam/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari game di Steam Store resmi berdasarkan judul/kata kunci",
  parameters: [{"name":"query","required":true,"example":"elden ring"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/steam/search", 'GET', values, cdn);
  }
};
