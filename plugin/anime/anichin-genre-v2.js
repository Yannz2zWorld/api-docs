'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Anichin Genre",
  category: "Anime",
  path: "/api/anime/anichin/genre-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "List semua genre Anichin, atau filter anime berdasarkan genre tertentu.",
  parameters: [{"name":"slug","required":true,"example":"action","description":"Slug genre, misal: action, romance, comedy. Kosongkan untuk list semua genre."},{"name":"page","required":true,"example":"1","description":"Nomor halaman (default: 1)"}],
  async run({ values, cdn }) {
    return proxyDinonic("/anime/anichin/genre", 'GET', values, cdn);
  }
};
