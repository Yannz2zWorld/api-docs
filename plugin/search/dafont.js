'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "DaFont Search",
  category: "Search",
  path: "/api/search/dafont",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Cari DaFont Search: kirim kata kunci, dapat hasilnya.",
  parameters: [
    { name: "query", required: true, description: "Kata kunci" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/search/dafont", 'GET', values, cdn);
  }
};
