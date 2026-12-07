'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "MAL Top Anime",
  category: "Anime",
  path: "/api/anime/mal/top",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Top anime atau manga dari MyAnimeList",
  parameters: [{"name":"type","required":false,"example":"manga","description":"pilihan: anime, manga"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/mal/top", 'GET', values, cdn);
  }
};
