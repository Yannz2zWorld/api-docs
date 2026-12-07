'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Nekopoi Download MP4",
  category: "Anime Hen",
  path: "/api/anime-hen/nekopoi/download",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ekstrak stream video langsung (MP4 / HLS m3u8) dari halaman episode Nekopoi jika server mendukung",
  parameters: [{"name":"url","required":true,"example":"https://nekopoi.care/xk-8179-menerima-panggilan-dari-nomor-tak-dikenal-ibu-rumah-tangga-seksi-berujung-diperkosa-secara-brutal/"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime-hen/nekopoi/download", 'GET', values, cdn);
  }
};
