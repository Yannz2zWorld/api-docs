'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Anichin List",
  category: "Anime",
  path: "/api/anime/anichin/list-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Ambil semua daftar anime yang tersedia di Anichin.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyDinonic("/anime/anichin/list", 'GET', values, cdn);
  }
};
