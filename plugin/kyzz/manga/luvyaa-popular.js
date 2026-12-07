'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Luvyaa Popular",
  category: "Manga",
  path: "/api/manga/luvyaa/popular",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Daftar komik populer di Luvyaa ID",
  parameters: [{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/manga/luvyaa/popular", 'GET', values, cdn);
  }
};
