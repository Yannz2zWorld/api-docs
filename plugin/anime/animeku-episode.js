'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Animeku Episode Stream",
  category: "Anime",
  path: "/api/anime/animeku/episode",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Retrieve episode video details and direct streaming URLs by video ID (vid).",
  parameters: [
    {name: "id",required: true,description: "Video ID of the episode"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/animeku/episode', 'GET', values, cdn);
  }
};
