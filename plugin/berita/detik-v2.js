'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Detik",
  category: "Berita",
  path: "/api/news/detik-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Ambil berita terbaru dari Detik.com.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyDinonic("/berita/detik", 'GET', values, cdn);
  }
};
