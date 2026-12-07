'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Aniwaves Recent Updates",
  category: "Anime",
  path: "/api/anime/aniwaves/recent",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan anime update terbaru berdasarkan tipe tab",
  parameters: [{"name":"type","required":false,"example":"updated","description":"pilihan: all, updated, sub, dub, chinese, trending, random"},{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/aniwaves/recent", 'GET', values, cdn);
  }
};
