'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "MangaDex — Read / Chapter Images",
  category: "Manga",
  path: "/api/manga/mangadex/read-v2",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Fetch all chapter image URLs from MangaDex @Home Network.",
  parameters: [
    {name: "chapterId",required: true,description: "chapterId"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/mangadex/read', 'GET', values, cdn);
  }
};
