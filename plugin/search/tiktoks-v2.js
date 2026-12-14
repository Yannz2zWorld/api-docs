'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Tiktok Search V4",
  category: "Search",
  path: "/api/search/tiktoks-v2",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Cari Tiktok Search V4: kirim kata kunci, dapat hasilnya.",
  parameters: [
    { name: "query", required: true, description: "Kata kunci" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/search/tiktoksv4", 'GET', values, cdn);
  }
};
