'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Nekopoi Hentai List",
  category: "Anime Hen",
  path: "/api/anime-hen/nekopoi/hentai-list",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil katalog daftar seri Hentai lengkap terindeks dari A sampai Z di Nekopoi",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime-hen/nekopoi/hentai-list", 'GET', values, cdn);
  }
};
