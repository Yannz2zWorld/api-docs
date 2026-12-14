'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "MangaSusuku — Genres",
  category: "Manga",
  path: "/api/manga/mangasusuku/genres",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search comic/manhwa by genre on MangaSusuku.",
  parameters: [
    {name: "genre",required: true,example: "action",description: "genre"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/mangasusuku/genres', 'GET', values, cdn);
  }
};
