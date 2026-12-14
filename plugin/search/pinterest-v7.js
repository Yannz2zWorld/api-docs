'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Pinterest Unduh",
  category: "Search",
  path: "/api/search/pinterest-v7",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Cari Pinterest Unduh: kirim kata kunci, dapat hasilnya.",
  parameters: [
    { name: "action", required: true, description: "Pilihan: search, download, stalk, lens" },
    { name: "url", required: false, description: "Link" },
    { name: "source", required: false, description: "source" },
    { name: "query", required: false, description: "Kata kunci" },
    { name: "username", required: false, description: "Username" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/search/pinterest", 'GET', values, cdn);
  }
};
