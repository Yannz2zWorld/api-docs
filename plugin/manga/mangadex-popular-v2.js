'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "MangaDex — Popular",
  category: "Manga",
  path: "/api/manga/mangadex/popular-v2",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Most popular manga (most followed) on MangaDex.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/mangadex/popular', 'GET', values, cdn);
  }
};
