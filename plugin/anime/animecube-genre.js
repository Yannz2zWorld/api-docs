'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "AnimeCube — Genre",
  category: "Anime",
  path: "/api/anime/animecube/genre",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Filter donghua by genre on AnimeCube.",
  parameters: [
    {name: "genre",required: true,example: "Action",description: "Donghua genre to filter by"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/animecube/genre', 'GET', values, cdn);
  }
};
