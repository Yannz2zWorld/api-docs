'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Keikomik Read Chapter",
  category: "Manga",
  path: "/api/manga/keikomik/read",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil daftar gambar halaman chapter untuk membaca komik",
  parameters: [{"name":"slug","required":true,"example":"solo-leveling-ragnarok"},{"name":"chapter","required":false,"example":"48"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/manga/keikomik/read", 'GET', values, cdn);
  }
};
