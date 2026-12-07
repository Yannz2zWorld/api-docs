'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Bing Image Search",
  category: "Search",
  path: "/api/search/bingimage-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Pencarian gambar beresolusi tinggi dan wallpaper dari mesin pencari Bing",
  parameters: [{"name":"q","required":true,"example":"aesthetic anime wallpaper 4k","description":"Kata kunci gambar yang ingin dicari"},{"name":"count","required":false,"example":"20","description":"Jumlah hasil gambar (default 20)"}],
  async run({ values, cdn }) {
    return proxyDinonic("/search/bing-image", 'GET', values, cdn);
  }
};
