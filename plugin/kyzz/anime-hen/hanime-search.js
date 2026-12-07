'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Hanime Search",
  category: "Anime Hen",
  path: "/api/anime-hen/hanime/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari anime hentai di Hanime.tv berdasarkan kata kunci",
  parameters: [{"name":"query","required":true,"example":"overflow"},{"name":"page","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime-hen/hanime/search", 'GET', values, cdn);
  }
};
