'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Aniwaves Detail",
  category: "Anime",
  path: "/api/anime/aniwaves/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan detail anime, sinopsis, season, dan anime terkait berdasarkan slug",
  parameters: [{"name":"slug","required":true,"example":"naruto-76396"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/aniwaves/detail", 'GET', values, cdn);
  }
};
