'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Animeku Search",
  category: "Anime",
  path: "/api/anime/animeku/search",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search anime titles from the Animeku catalogue.",
  parameters: [
    {name: "q",required: true,description: "Search query for anime title"},
    {name: "sort",required: false,example: "rating",description: "Sorting criteria (default: rating)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/animeku/search', 'GET', values, cdn);
  }
};
