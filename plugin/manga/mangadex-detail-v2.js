'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "MangaDex — Detail",
  category: "Manga",
  path: "/api/manga/mangadex/detail-v2",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Manga details from MangaDex.",
  parameters: [
    {name: "id",required: true,description: "id"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/mangadex/detail', 'GET', values, cdn);
  }
};
