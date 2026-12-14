'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Sfilemobi",
  category: "Search",
  path: "/api/search/sfilemobi",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Cari Sfilemobi: kirim kata kunci, dapat hasilnya.",
  parameters: [
    { name: "text1", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/search/sfilemobi", 'GET', values, cdn);
  }
};
