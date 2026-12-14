'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Nekopoi Search",
  category: "Anime",
  path: "/api/anime/nekopoi/search",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search for anime from Nekopoi.",
  parameters: [
    {name: "q",required: true,description: "Search query for anime"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/nekopoi/search', 'GET', values, cdn);
  }
};
