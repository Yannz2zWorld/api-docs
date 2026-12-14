'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Animein — Streams",
  category: "Anime",
  path: "/api/anime/animein/streams",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Fetch direct video streaming servers and links for an anime episode from Animein.",
  parameters: [
    {name: "id",required: true,description: "Episode ID for streaming links"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/animein/streams', 'GET', values, cdn);
  }
};
