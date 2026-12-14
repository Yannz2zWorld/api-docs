'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Animeku Detail",
  category: "Anime",
  path: "/api/anime/animeku/detail",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Retrieve full details of an anime by category ID (cid).",
  parameters: [
    {name: "id",required: true,description: "Category ID of the anime"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/animeku/detail', 'GET', values, cdn);
  }
};
