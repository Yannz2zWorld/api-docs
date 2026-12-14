'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "MangaDex — Latest",
  category: "Manga",
  path: "/api/manga/mangadex/latest-v2",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Latest manga releases and chapter updates on MangaDex.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/mangadex/latest', 'GET', values, cdn);
  }
};
