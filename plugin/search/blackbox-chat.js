'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Blackbox Chat",
  category: "Search",
  path: "/api/search/blackbox-chat",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Cari Blackbox Chat: kirim kata kunci, dapat hasilnya.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/search/blackbox-chat", 'GET', values, cdn);
  }
};
