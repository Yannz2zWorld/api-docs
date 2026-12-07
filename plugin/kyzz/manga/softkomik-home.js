'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "SoftKomik Home",
  category: "Manga",
  path: "/api/manga/softkomik/home",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Beranda SoftKomik",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/manga/softkomik/home", 'GET', values, cdn);
  }
};
