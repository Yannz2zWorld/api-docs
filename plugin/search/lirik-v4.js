'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Lirik",
  category: "Search",
  path: "/api/search/lirik-v4",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Cari Lirik: kirim kata kunci, dapat hasilnya.",
  parameters: [
    { name: "lirik", required: true, description: "lirik" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/search/lirik", 'GET', values, cdn);
  }
};
