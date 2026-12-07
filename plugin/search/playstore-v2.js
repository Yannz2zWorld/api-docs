'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Playstore",
  category: "Search",
  path: "/api/search/playstore-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Play Store search API untuk mencari aplikasi berdasarkan keyword. Mengembalikan nama, developer, rating, gambar, dan link aplikasi.",
  parameters: [{"name":"q","required":true,"description":"Nama aplikasi yang ingin dicari di Google Play Store"}],
  async run({ values, cdn }) {
    return proxyDinonic("/search/v2/playstore", 'GET', values, cdn);
  }
};
