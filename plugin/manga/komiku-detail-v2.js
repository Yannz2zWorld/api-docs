'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Komiku Detail",
  category: "Manga",
  path: "/api/manga/komiku/detail-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Ambil detail informasi dan daftar chapter komik.",
  parameters: [{"name":"url","required":true,"example":"https://komiku.org/manga/from-goblin-to-goblin-god/","description":"URL lengkap halaman komik di Komiku"}],
  async run({ values, cdn }) {
    return proxyDinonic("/komik/komiku/detail", 'GET', values, cdn);
  }
};
