'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Anichin Home",
  category: "Anime",
  path: "/api/anime/anichin/home-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Ambil daftar anime terbaru dari homepage Anichin, dikelompokkan per section.",
  parameters: [{"name":"page","required":true,"example":"1","description":"Nomor halaman (default: 1)"}],
  async run({ values, cdn }) {
    return proxyDinonic("/anime/anichin/home", 'GET', values, cdn);
  }
};
