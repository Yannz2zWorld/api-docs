'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "SoftKomik List",
  category: "Manga",
  path: "/api/manga/softkomik/list",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Daftar katalog komik",
  parameters: [{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/manga/softkomik/list", 'GET', values, cdn);
  }
};
