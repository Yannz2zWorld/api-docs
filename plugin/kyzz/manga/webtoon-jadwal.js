'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Webtoon Jadwal",
  category: "Manga",
  path: "/api/manga/webtoon/jadwal",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil daftar komik Webtoon Originals berdasarkan hari tayang",
  parameters: [{"name":"hari","required":false,"example":"rabu","description":"pilihan: senin, selasa, rabu, kamis, jumat, sabtu, minggu"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/manga/webtoon/jadwal", 'GET', values, cdn);
  }
};
