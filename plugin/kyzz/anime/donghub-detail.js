'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Donghub Detail",
  category: "Anime",
  path: "/api/anime/donghub/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan detail donghua, daftar episode, dan rekomendasi berdasarkan slug atau URL",
  parameters: [{"name":"url","required":true}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/donghub/detail", 'GET', values, cdn);
  }
};
