'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Komiku Latest",
  category: "Manga",
  path: "/api/manga/komiku/latest-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Ambil daftar komik update terbaru.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyDinonic("/komik/komiku/latest", 'GET', values, cdn);
  }
};
