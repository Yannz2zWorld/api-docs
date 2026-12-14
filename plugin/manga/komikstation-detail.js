'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "KomikStation — Detail",
  category: "Manga",
  path: "/api/manga/komikstation/detail",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Fetch comic details and chapter list from KomikStation.",
  parameters: [
    {name: "url",required: true,description: "url"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/komikstation/detail', 'GET', values, cdn);
  }
};
