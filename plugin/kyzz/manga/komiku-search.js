'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Komiku Search",
  category: "Manga",
  path: "/api/manga/komiku/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Pencarian manga/komik di Komiku",
  parameters: [{"name":"query","required":true,"example":"naruto"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/manga/komiku/search", 'GET', values, cdn);
  }
};
