'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Komiku Latest Manga",
  category: "Manga",
  path: "/api/manga/komiku/latest",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Daftar komik / chapter terbaru yang rilis di Komiku",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/manga/komiku/latest", 'GET', values, cdn);
  }
};
