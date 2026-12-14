'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "KomikStation — Trending",
  category: "Manga",
  path: "/api/manga/komikstation/trending",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Fetch trending comics from KomikStation.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/komikstation/trending', 'GET', values, cdn);
  }
};
