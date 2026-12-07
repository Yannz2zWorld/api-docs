'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Samehadaku Home Page V2",
  category: "Anime",
  path: "/api/anime/samehadaku/home-v2",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Get top weekly anime, latest anime episodes, and latest anime movies from Samehadaku",
  parameters: [{"name":"type","required":false,"description":"pilihan: top, latest, movie"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/samehadaku/home", 'GET', values, cdn);
  }
};
