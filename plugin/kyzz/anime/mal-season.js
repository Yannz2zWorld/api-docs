'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "MAL Currently Airing",
  category: "Anime",
  path: "/api/anime/mal/season",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "List anime yang lagi tayang musim ini dari MyAnimeList",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/mal/season", 'GET', values, cdn);
  }
};
