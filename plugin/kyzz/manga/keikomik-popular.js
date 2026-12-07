'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Keikomik Popular",
  category: "Manga",
  path: "/api/manga/keikomik/popular",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil daftar komik populer / trending di Keikomik",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/manga/keikomik/popular", 'GET', values, cdn);
  }
};
