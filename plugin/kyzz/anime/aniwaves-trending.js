'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Aniwaves Trending",
  category: "Anime",
  path: "/api/anime/aniwaves/trending",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan daftar trending anime terkait berdasarkan anime ID",
  parameters: [{"name":"id","required":true,"example":"76396"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/aniwaves/trending", 'GET', values, cdn);
  }
};
