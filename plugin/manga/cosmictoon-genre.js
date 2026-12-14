'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Cosmictoon — Genre",
  category: "Manga",
  path: "/api/manga/cosmictoon/genre",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get manga list by genre from CosmicScans (02.cosmicscans.to).",
  parameters: [
    {name: "genre",required: true,example: "action",description: "genre"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/cosmictoon/genre', 'GET', values, cdn);
  }
};
