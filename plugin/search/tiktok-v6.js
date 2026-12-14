'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "TikTok Search v2",
  category: "Search",
  path: "/api/search/tiktok-v6",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Cari TikTok Search v2: kirim kata kunci, dapat hasilnya.",
  parameters: [
    { name: "query", required: true, description: "Kata kunci" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/search/tiktok2", 'GET', values, cdn);
  }
};
