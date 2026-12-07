'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Remove BG",
  category: "Tools",
  path: "/api/tools/removebg-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Hapus background foto menggunakan iLoveIMG AI",
  parameters: [{"name":"url","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/ai/removebg", 'GET', values, cdn);
  }
};
