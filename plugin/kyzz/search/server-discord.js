'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Search Server Discord",
  category: "Search",
  path: "/api/search/server-discord",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari server Discord publik berdasarkan kata kunci",
  parameters: [{"name":"query","required":true,"example":"roblox"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/search/server-discord", 'GET', values, cdn);
  }
};
