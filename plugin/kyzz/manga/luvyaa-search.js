'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Luvyaa Search",
  category: "Manga",
  path: "/api/manga/luvyaa/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Pencarian manga/komik di Luvyaa ID",
  parameters: [{"name":"query","required":true,"example":"love"},{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/manga/luvyaa/search", 'GET', values, cdn);
  }
};
