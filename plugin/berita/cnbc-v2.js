'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Cnbcindonesia",
  category: "Berita",
  path: "/api/news/cnbc-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Ambil berita terbaru dari CNBC Indonesia.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyDinonic("/berita/cnbcindonesia", 'GET', values, cdn);
  }
};
