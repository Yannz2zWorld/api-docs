'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Winbu — Search",
  category: "Anime",
  path: "/api/anime/winbu/search",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search anime on Winbu.",
  parameters: [
    {name: "q",required: true,description: "Search query for anime"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/winbu/search', 'GET', values, cdn);
  }
};
