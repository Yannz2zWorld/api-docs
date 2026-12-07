'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "MangaDex Read Chapter",
  category: "Manga",
  path: "/api/manga/mangadex/read",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan daftar URL gambar halaman manga untuk membaca chapter",
  parameters: [{"name":"chapter_id","required":false,"example":"4580a9c2-433a-459b-8024-226c4f81fe43"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/manga/mangadex/read", 'GET', values, cdn);
  }
};
