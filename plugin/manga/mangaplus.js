'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "MANGA Plus",
  category: "Manga",
  path: "/api/manga/mangaplus",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "MANGA Plus (Shueisha): update harian, featured, ranking, list, cari, detail, sama baca chapter.",
  parameters: [
    { name: "type", required: true, example: "home", description: "home, updates, featured, ranking, list, search, detail, atau viewer" },
    { name: "query", required: false, description: "Kata kunci (type=search)" },
    { name: "id", required: false, description: "ID judul (type=detail) atau ID chapter (type=viewer)" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud('/komik/mangaplus', 'GET', values, cdn);
  }
};
