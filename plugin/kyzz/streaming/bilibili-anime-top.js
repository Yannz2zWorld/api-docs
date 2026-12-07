'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Bilibili anime-top",
  category: "Streaming",
  path: "/api/streaming/bilibili/anime-top",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ranking anime top hits Bilibili",
  parameters: [{"name":"locale","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/bilibili/anime-top", 'GET', values, cdn);
  }
};
