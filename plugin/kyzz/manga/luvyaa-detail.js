'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Luvyaa Detail",
  category: "Manga",
  path: "/api/manga/luvyaa/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Detail komik & daftar chapter di Luvyaa ID",
  parameters: [{"name":"slug","required":true,"example":"love-junkie"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/manga/luvyaa/detail", 'GET', values, cdn);
  }
};
