'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Komik6 — Detail",
  category: "Manga",
  path: "/api/manga/komik6/detail",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Fetch manga details and chapter list.",
  parameters: [
    {name: "url",required: true,description: "url"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/komik6/detail', 'GET', values, cdn);
  }
};
