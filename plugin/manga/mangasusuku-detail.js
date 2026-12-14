'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "MangaSusuku — Detail",
  category: "Manga",
  path: "/api/manga/mangasusuku/detail",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Comic details and chapter list from MangaSusuku.",
  parameters: [
    {name: "slug",required: true,description: "slug"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/mangasusuku/detail', 'GET', values, cdn);
  }
};
