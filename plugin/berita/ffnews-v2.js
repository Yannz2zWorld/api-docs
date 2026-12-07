'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Free Fire Info Server Indonesia",
  category: "Berita",
  path: "/api/berita/ffnews-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Ambil berita terbaru Free Fire dari website resmi.",
  parameters: [{"name":"limit","required":false,"example":"5","description":"Jumlah berita yang diambil (default: 5, max: 20)"}],
  async run({ values, cdn }) {
    return proxyDinonic("/berita/ff-news", 'GET', values, cdn);
  }
};
