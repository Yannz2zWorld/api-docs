'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Nekopoi Search",
  category: "Anime Hen",
  path: "/api/anime-hen/nekopoi/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari postingan video, 3d, episode atau seri anime di Nekopoi berdasarkan kata kunci",
  parameters: [{"name":"query","required":true,"example":"harem"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime-hen/nekopoi/search", 'GET', values, cdn);
  }
};
