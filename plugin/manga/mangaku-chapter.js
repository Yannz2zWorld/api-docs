'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "MangaKu — Chapter",
  category: "Manga",
  path: "/api/manga/mangaku/chapter",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Fetch chapter page images from MangaKu.",
  parameters: [
    {name: "url",required: true,description: "url"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/mangaku/chapter', 'GET', values, cdn);
  }
};
