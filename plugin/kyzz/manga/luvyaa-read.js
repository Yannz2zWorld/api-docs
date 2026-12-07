'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Luvyaa Read Chapter",
  category: "Manga",
  path: "/api/manga/luvyaa/read",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Gambar halaman chapter komik di Luvyaa ID",
  parameters: [{"name":"slug","required":true,"example":"martial-peak"},{"name":"chapter","required":false,"example":"100"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/manga/luvyaa/read", 'GET', values, cdn);
  }
};
