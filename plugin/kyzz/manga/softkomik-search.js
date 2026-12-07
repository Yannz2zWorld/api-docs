'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "SoftKomik Search",
  category: "Manga",
  path: "/api/manga/softkomik/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari komik",
  parameters: [{"name":"query","required":true,"example":"nano machine"},{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/manga/softkomik/search", 'GET', values, cdn);
  }
};
