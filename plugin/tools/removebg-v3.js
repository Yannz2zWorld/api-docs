'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Remove BG v2",
  category: "Tools",
  path: "/api/tools/removebg-v3",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Hapus background foto menjadi transparan atau putih menggunakan Dezgo AI",
  parameters: [{"name":"url","required":true,"example":"https://i.ibb.co/3sX8M8K/sample.jpg","description":"URL gambar yang ingin dihapus backgroundnya"},{"name":"mode","required":false,"example":"transparent","description":"Pilihan mode background: 'transparent' atau 'white' (default: transparent)"}],
  async run({ values, cdn }) {
    return proxyDinonic("/ai/v2/removebg", 'GET', values, cdn);
  }
};
