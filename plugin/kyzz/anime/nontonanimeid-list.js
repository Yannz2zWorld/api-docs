'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "NontonAnimeID List",
  category: "Anime",
  path: "/api/anime/nontonanimeid/list",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan daftar anime dengan opsi query filtering",
  parameters: [{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/nontonanimeid/list", 'GET', values, cdn);
  }
};
