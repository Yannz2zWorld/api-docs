'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Hentai Haven Trending",
  category: "Anime Hen",
  path: "/api/anime-hen/hentaihaven/trending",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil daftar hentai paling populer / trending di Hentai Haven",
  parameters: [{"name":"page","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime-hen/hentaihaven/trending", 'GET', values, cdn);
  }
};
