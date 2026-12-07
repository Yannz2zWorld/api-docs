'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Samehadaku List",
  category: "Anime",
  path: "/api/anime/samehadaku/list",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Get directory list of all anime titles from Samehadaku",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/samehadaku/list", 'GET', values, cdn);
  }
};
