'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "KomikCast — Home",
  category: "Manga",
  path: "/api/manga/komikcast/home",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Latest comic updates from the KomikCast homepage.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/komikcast/home', 'GET', values, cdn);
  }
};
