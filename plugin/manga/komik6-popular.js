'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Komik6 — Popular",
  category: "Manga",
  path: "/api/manga/komik6/popular",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Fetch popular manga from Komik6.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/komik6/popular', 'GET', values, cdn);
  }
};
