'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "NPM Search",
  category: "Search",
  path: "/api/search/npm-v3",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Cari NPM Search: kirim kata kunci, dapat hasilnya.",
  parameters: [
    { name: "query", required: true, description: "Kata kunci" },
    { name: "package", required: false, description: "package" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/search/npm", 'GET', values, cdn);
  }
};
