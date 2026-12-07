'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "AnimeLovers Episodes",
  category: "Anime",
  path: "/api/anime/animelovers/episodes",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Daftar episode berdasarkan series_id",
  parameters: [{"name":"series_id","required":true,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/animelovers/episodes", 'GET', values, cdn);
  }
};
