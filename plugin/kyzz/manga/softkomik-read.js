'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "SoftKomik Read",
  category: "Manga",
  path: "/api/manga/softkomik/read",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Baca gambar chapter komik",
  parameters: [{"name":"url","required":true,"example":"nano-machine-bahasa-indonesia"},{"name":"chapter","required":false,"example":"001"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/manga/softkomik/read", 'GET', values, cdn);
  }
};
