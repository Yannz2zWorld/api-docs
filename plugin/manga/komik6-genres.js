'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Komik6 — Genres",
  category: "Manga",
  path: "/api/manga/komik6/genres",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Fetch manga titles categorized by genre.",
  parameters: [
    {name: "genre",required: true,example: "Action",description: "genre"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/komik6/genres', 'GET', values, cdn);
  }
};
