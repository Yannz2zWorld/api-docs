'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Dramabox Kategori",
  category: "Streaming",
  path: "/api/streaming/dramabox",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Nonton Dramabox Kategori: daftar, cari, sama detail.",
  parameters: [
    { name: "action", required: true, example: "home", description: "Pilihan: home, search, detail, categories, category" },
    { name: "id", required: false, example: "1", description: "ID" },
    { name: "page", required: false, description: "page" },
    { name: "locale", required: false, description: "locale" },
    { name: "q", required: false, description: "Kata kunci" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/streaming/dramabox", 'GET', values, cdn);
  }
};
