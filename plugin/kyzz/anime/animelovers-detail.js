'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "AnimeLovers Detail",
  category: "Anime",
  path: "/api/anime/animelovers/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Detail series dan daftar episode AnimeLovers V3",
  parameters: [{"name":"slug","required":true,"example":"black-clover"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/animelovers/detail", 'GET', values, cdn);
  }
};
