'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Samehadaku Episode",
  category: "Anime",
  path: "/api/anime/samehadaku/episode",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Get video players list, iframe/mirror list, and episode download links using the episode URL",
  parameters: [{"name":"url","required":true,"example":"https://v2.samehadaku.how/one-piece-episode-1114/"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/samehadaku/episode", 'GET', values, cdn);
  }
};
