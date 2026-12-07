'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Hentai Haven Search",
  category: "Anime Hen",
  path: "/api/anime-hen/hentaihaven/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari episode atau seri anime hentai di Hentai Haven berdasarkan kata kunci",
  parameters: [{"name":"query","required":true,"example":"overflow"},{"name":"page","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime-hen/hentaihaven/search", 'GET', values, cdn);
  }
};
