'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "MangaToon — Genres",
  category: "Manga",
  path: "/api/manga/mangatoon/genres",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search comics by genre on MangaToon.",
  parameters: [
    {name: "genre",required: true,example: "romantis",description: "genre"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/mangatoon/genres', 'GET', values, cdn);
  }
};
