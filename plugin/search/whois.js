'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Whois",
  category: "Search",
  path: "/api/search/whois",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Cari Whois: kirim kata kunci, dapat hasilnya.",
  parameters: [
    { name: "query", required: true, description: "Kata kunci" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/webzone/whois", 'GET', values, cdn);
  }
};
