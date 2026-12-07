'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "XNXX Search",
  category: "Nsfw",
  path: "/api/nsfw/xnxx/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari video di XNXX berdasarkan kata kunci pencarian",
  parameters: [{"name":"query","required":true,"example":"japanese"},{"name":"page","required":true,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/nsfw/xnxx/search", 'GET', values, cdn);
  }
};
