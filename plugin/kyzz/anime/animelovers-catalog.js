'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "AnimeLovers Catalog",
  category: "Anime",
  path: "/api/anime/animelovers/catalog",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Katalog series AnimeLovers V3 dengan filter genre",
  parameters: [{"name":"genre","required":false},{"name":"page","required":false},{"name":"limit","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/animelovers/catalog", 'GET', values, cdn);
  }
};
