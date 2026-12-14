'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "MangaSusuku — Home",
  category: "Manga",
  path: "/api/manga/mangasusuku/home",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Latest comic/manhwa updates from MangaSusuku.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/mangasusuku/home', 'GET', values, cdn);
  }
};
