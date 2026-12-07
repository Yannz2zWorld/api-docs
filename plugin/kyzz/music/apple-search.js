'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Apple Music Search",
  category: "Music",
  path: "/api/music/apple-search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari lagu di Apple Music berdasarkan query",
  parameters: [{"name":"query","required":true,"example":"let it happen"},{"name":"limit","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/music/apple-search", 'GET', values, cdn);
  }
};
