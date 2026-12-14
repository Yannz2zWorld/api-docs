'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Spotify Search",
  category: "Search",
  path: "/api/search/spotify-v4",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Cari Spotify Search: kirim kata kunci, dapat hasilnya.",
  parameters: [
    { name: "query", required: true, description: "Kata kunci" },
    { name: "limit", required: false, description: "limit" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/search/spotify", 'GET', values, cdn);
  }
};
