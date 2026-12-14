'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Animeku Popular",
  category: "Anime",
  path: "/api/anime/animeku/popular",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Retrieve popular anime series catalogue (automatically fetches up to 5 pages).",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/animeku/popular', 'GET', values, cdn);
  }
};
