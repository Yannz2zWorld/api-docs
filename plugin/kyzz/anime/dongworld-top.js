'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Dongworld Top",
  category: "Anime",
  path: "/api/anime/dongworld/top",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil daftar Donghua terpopuler di halaman utama Dongworld",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/dongworld/top", 'GET', values, cdn);
  }
};
