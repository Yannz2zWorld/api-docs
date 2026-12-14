'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Komik6 — Download",
  category: "Manga",
  path: "/api/manga/komik6/download",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Fetch chapter image list.",
  parameters: [
    {name: "url",required: true,description: "url"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/komik6/download', 'GET', values, cdn);
  }
};
