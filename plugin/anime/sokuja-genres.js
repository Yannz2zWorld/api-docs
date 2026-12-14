'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Sokuja Genres",
  category: "Anime",
  path: "/api/anime/sokuja/genres",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Fetch genre list or anime by genre from Sokuja.",
  parameters: [
    {name: "genre",required: false,example: "action",description: "Anime genre to filter by"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/sokuja/genres', 'GET', values, cdn);
  }
};
