'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Otakudesu Search Anime",
  category: "Anime",
  path: "/api/anime/otakudesu/search-v3",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search anime titles on Otakudesu",
  parameters: [
    {name: "query",required: true,description: "Search query for anime"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/otakudesu/search', 'GET', values, cdn);
  }
};
