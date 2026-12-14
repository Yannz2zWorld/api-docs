'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Animein — Info",
  category: "Anime",
  path: "/api/anime/animein/info",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Fetch anime detail, seasons, and episodes from Animein.",
  parameters: [
    {name: "id",required: true,description: "Anime ID or URL"},
    {name: "all",required: false,example: "true",description: "Fetch all episodes automatically"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/animein/info', 'GET', values, cdn);
  }
};
