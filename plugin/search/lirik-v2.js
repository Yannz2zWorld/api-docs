'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Lirik",
  category: "Search",
  path: "/api/search/lirik-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Lyrics search API multi-source (LRCLIB, Genius, Musixmatch). Mengambil lirik lagu dari beberapa sumber fallback otomatis.",
  parameters: [{"name":"q","required":true,"example":"Astaga bercanda","description":"Judul lagu atau nama artis untuk mencari lirik"}],
  async run({ values, cdn }) {
    return proxyDinonic("/search/v2/lirik", 'GET', values, cdn);
  }
};
