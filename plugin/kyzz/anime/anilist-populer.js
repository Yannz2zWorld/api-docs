'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "AniList Populer",
  category: "Anime",
  path: "/api/anime/anilist/populer",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Daftar anime trending, popular season ini, upcoming, dan top all-time dari AniList",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/anilist/populer", 'GET', values, cdn);
  }
};
