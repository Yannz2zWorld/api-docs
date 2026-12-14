'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Komik6 — Latest",
  category: "Manga",
  path: "/api/manga/komik6/latest",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Fetch the latest manga from Komik6.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/komik6/latest', 'GET', values, cdn);
  }
};
