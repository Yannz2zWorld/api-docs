'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Wikipedia Article Search V2",
  category: "Search",
  path: "/api/search/wikipedia-v2",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari & ambil artikel Wikipedia lengkap dengan infobox, seksi, dan gambar",
  parameters: [{"name":"query","required":true,"example":"Rendang"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/search/wikipedia", 'GET', values, cdn);
  }
};
