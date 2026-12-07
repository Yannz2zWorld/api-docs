'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Dongworld Detail",
  category: "Anime",
  path: "/api/anime/dongworld/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil detail info donghua dan daftar episodenya",
  parameters: [{"name":"slug","required":true,"example":"swallowed-star"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/dongworld/detail", 'GET', values, cdn);
  }
};
