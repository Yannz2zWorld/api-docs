'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "KomikCast — Genres",
  category: "Manga",
  path: "/api/manga/komikcast/genres",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search comic by genre on KomikCast.",
  parameters: [
    {name: "genre",required: true,description: "genre"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/komikcast/genres', 'GET', values, cdn);
  }
};
