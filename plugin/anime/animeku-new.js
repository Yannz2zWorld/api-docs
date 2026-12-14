'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Animeku New Series",
  category: "Anime",
  path: "/api/anime/animeku/new",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Retrieve newly added anime series (automatically fetches up to 5 pages).",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/animeku/new', 'GET', values, cdn);
  }
};
