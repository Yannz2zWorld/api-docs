'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Otakudesu Search",
  category: "Anime",
  path: "/api/anime/otakudesu/search-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Pencarian anime di Otakudesu.",
  parameters: [{"name":"q","required":true,"example":"naruto","description":"Kata kunci"}],
  async run({ values, cdn }) {
    return proxyDinonic("/anime/otakudesu/search", 'GET', values, cdn);
  }
};
