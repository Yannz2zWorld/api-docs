'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Hanime Trending",
  category: "Anime Hen",
  path: "/api/anime-hen/hanime/trending",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil daftar video trending dari Hanime.tv",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime-hen/hanime/trending", 'GET', values, cdn);
  }
};
