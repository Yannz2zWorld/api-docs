'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Samehadaku Detail V2",
  category: "Anime",
  path: "/api/anime/samehadaku/detail-v2",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Get full details of an anime or movie (genre, description, episodes list, recommendations) using its page URL",
  parameters: [{"name":"url","required":true,"example":"https://v2.samehadaku.how/anime/one-piece/"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/samehadaku/detail", 'GET', values, cdn);
  }
};
