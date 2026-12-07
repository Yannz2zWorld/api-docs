'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Antara",
  category: "Berita",
  path: "/api/news/antara-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Ambil berita terbaru dari ANTARA News.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyDinonic("/berita/antara", 'GET', values, cdn);
  }
};
