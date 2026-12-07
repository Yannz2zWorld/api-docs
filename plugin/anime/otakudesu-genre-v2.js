'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Otakudesu Genre",
  category: "Anime",
  path: "/api/anime/otakudesu/genre-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Daftar anime berdasarkan genre di Otakudesu.",
  parameters: [{"name":"slug","required":true,"example":"action","description":"Slug genre"},{"name":"page","required":false,"example":"1","description":"Nomor halaman"}],
  async run({ values, cdn }) {
    return proxyDinonic("/anime/otakudesu/genre", 'GET', values, cdn);
  }
};
