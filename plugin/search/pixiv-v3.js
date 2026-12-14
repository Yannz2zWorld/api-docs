'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Pixiv Detail",
  category: "Search",
  path: "/api/search/pixiv-v3",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Cari Pixiv Detail: kirim kata kunci, dapat hasilnya.",
  parameters: [
    { name: "action", required: true, example: "search", description: "Pilihan: search, detail, ranking, user, atau" },
    { name: "query", required: false, description: "Kata kunci" },
    { name: "id", required: false, example: "1", description: "ID" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/search/pixiv", 'GET', values, cdn);
  }
};
