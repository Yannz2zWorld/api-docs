'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "MangaDex — Chapters",
  category: "Manga",
  path: "/api/manga/mangadex/chapters-v2",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Chapter list from MangaDex with language filters.",
  parameters: [
    {name: "id",required: true,description: "id"},
    {name: "lang",required: false,description: "lang"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/mangadex/chapters', 'GET', values, cdn);
  }
};
