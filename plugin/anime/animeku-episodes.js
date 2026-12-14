'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Animeku Episodes",
  category: "Anime",
  path: "/api/anime/animeku/episodes",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Retrieve episode list for an anime by category ID (cid, up to 5 pages).",
  parameters: [
    {name: "id",required: true,description: "Category ID of the anime"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/animeku/episodes', 'GET', values, cdn);
  }
};
