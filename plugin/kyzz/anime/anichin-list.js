'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Anichin List",
  category: "Anime",
  path: "/api/anime/anichin/list",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Daftar donghua terbaru dari Anichin: home, ongoing, atau completed",
  parameters: [{"name":"type","required":false,"example":"ongoing","description":"pilihan: home, ongoing, completed"},{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/anichin/list", 'GET', values, cdn);
  }
};
