'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "AnimeLovers Stream",
  category: "Anime",
  path: "/api/anime/animelovers/stream",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Link streaming MP4 & mirror episode AnimeLovers V3",
  parameters: [{"name":"series_id","required":true,"example":"1"},{"name":"episode","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/animelovers/stream", 'GET', values, cdn);
  }
};
