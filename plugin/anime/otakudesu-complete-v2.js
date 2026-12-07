'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Otakudesu Complete",
  category: "Anime",
  path: "/api/anime/otakudesu/complete-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Daftar anime complete dari Otakudesu.",
  parameters: [{"name":"page","required":false,"example":"1","description":"Nomor halaman"}],
  async run({ values, cdn }) {
    return proxyDinonic("/anime/otakudesu/complete", 'GET', values, cdn);
  }
};
