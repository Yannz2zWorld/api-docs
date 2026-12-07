'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Komiku Genre",
  category: "Manga",
  path: "/api/manga/komiku/genre-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Ambil daftar genre komik yang tersedia.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyDinonic("/komik/komiku/genre", 'GET', values, cdn);
  }
};
