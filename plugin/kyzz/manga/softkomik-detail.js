'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "SoftKomik Detail",
  category: "Manga",
  path: "/api/manga/softkomik/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Detail komik & daftar chapter",
  parameters: [{"name":"url","required":true,"example":"nano-machine-bahasa-indonesia"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/manga/softkomik/detail", 'GET', values, cdn);
  }
};
