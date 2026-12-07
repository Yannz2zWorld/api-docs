'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Donghub Home",
  category: "Anime",
  path: "/api/anime/donghub/home",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan data homepage Donghub (Recommendations, Popular Today, Latest Release, Blog, Sidebar, dll)",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/donghub/home", 'GET', values, cdn);
  }
};
