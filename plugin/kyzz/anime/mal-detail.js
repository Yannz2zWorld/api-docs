'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "MAL Anime Detail",
  category: "Anime",
  path: "/api/anime/mal/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Detail lengkap anime berdasarkan MAL ID",
  parameters: [{"name":"id","required":true,"example":"20"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/mal/detail", 'GET', values, cdn);
  }
};
