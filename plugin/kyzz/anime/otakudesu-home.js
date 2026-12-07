'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Otakudesu Home",
  category: "Anime",
  path: "/api/anime/otakudesu/home",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan daftar anime ongoing dan complete terbaru di halaman utama Otakudesu",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/otakudesu/home", 'GET', values, cdn);
  }
};
