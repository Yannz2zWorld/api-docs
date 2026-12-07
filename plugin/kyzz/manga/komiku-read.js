'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Komiku Read Chapter",
  category: "Manga",
  path: "/api/manga/komiku/read",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil daftar gambar halaman chapter Komiku",
  parameters: [{"name":"slug","required":true,"example":"solo-leveling-ragnarok"},{"name":"chapter","required":false,"example":"48"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/manga/komiku/read", 'GET', values, cdn);
  }
};
