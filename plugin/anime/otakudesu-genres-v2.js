'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Otakudesu Genres",
  category: "Anime",
  path: "/api/anime/otakudesu/genres-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Daftar semua genre di Otakudesu.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyDinonic("/anime/otakudesu/genres", 'GET', values, cdn);
  }
};
