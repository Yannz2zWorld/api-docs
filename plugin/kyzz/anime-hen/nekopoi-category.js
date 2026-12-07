'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Nekopoi Category",
  category: "Anime Hen",
  path: "/api/anime-hen/nekopoi/category",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil daftar postingan berdasarkan kategori Nekopoi",
  parameters: [{"name":"category","required":false,"description":"pilihan: hentai, 3d-hentai, jav, 2d-animation, latest"},{"name":"page","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime-hen/nekopoi/category", 'GET', values, cdn);
  }
};
