'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Animeku Genres",
  category: "Anime",
  path: "/api/anime/animeku/genres",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Retrieve available genres or browse anime catalogue filtered by genre enum.",
  parameters: [
    {name: "genre",required: false,example: "OnGoing",description: "Filter anime catalogue by genre enum"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/animeku/genres', 'GET', values, cdn);
  }
};
