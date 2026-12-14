'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Anichin — Search",
  category: "Anime",
  path: "/api/anime/anichin/search",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search anime on Anichin.",
  parameters: [
    {name: "q",required: true,description: "Search query for anime"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/anichin/search', 'GET', values, cdn);
  }
};
