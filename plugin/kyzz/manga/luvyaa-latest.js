'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Luvyaa Latest",
  category: "Manga",
  path: "/api/manga/luvyaa/latest",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Daftar komik terbaru di Luvyaa ID",
  parameters: [{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/manga/luvyaa/latest", 'GET', values, cdn);
  }
};
