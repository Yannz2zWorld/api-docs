'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Luvyaa — Genres",
  category: "Manga",
  path: "/api/manga/luvyaa/genres-v2",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search manhwa/comic by genre on Luvyaa.",
  parameters: [
    {name: "genre",required: true,example: "action",description: "genre"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/luvyaa/genres', 'GET', values, cdn);
  }
};
