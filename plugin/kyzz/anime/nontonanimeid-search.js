'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "NontonAnimeID Search",
  category: "Anime",
  path: "/api/anime/nontonanimeid/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari anime di NontonAnimeID berdasarkan keyword",
  parameters: [{"name":"query","required":true},{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/nontonanimeid/search", 'GET', values, cdn);
  }
};
