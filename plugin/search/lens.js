'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Lens Chat",
  category: "Search",
  path: "/api/search/lens",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Cari Lens Chat: kirim kata kunci, dapat hasilnya.",
  parameters: [
    { name: "action", required: true, example: "search", description: "Pilihan: search, lens, identify, describe, resale, chat" },
    { name: "query", required: false, description: "Kata kunci" },
    { name: "lang", required: false, description: "lang" },
    { name: "country", required: false, description: "country" },
    { name: "image", required: false, description: "Link gambar" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/search/lens", 'GET', values, cdn);
  }
};
