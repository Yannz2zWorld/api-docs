'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Sokuja Search",
  category: "Anime",
  path: "/api/anime/sokuja/search-v2",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search anime on Sokuja.",
  parameters: [
    {name: "q",required: true,description: "Search query for anime"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/sokuja/search', 'GET', values, cdn);
  }
};
