'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Otakudesu Ongoing",
  category: "Anime",
  path: "/api/anime/otakudesu/ongoing-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Daftar anime ongoing dari Otakudesu.",
  parameters: [{"name":"page","required":false,"example":"1","description":"Nomor halaman"}],
  async run({ values, cdn }) {
    return proxyDinonic("/anime/otakudesu/ongoing", 'GET', values, cdn);
  }
};
