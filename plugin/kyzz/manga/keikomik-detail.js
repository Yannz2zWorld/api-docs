'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Keikomik Detail",
  category: "Manga",
  path: "/api/manga/keikomik/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil detail komik Keikomik beserta daftar chapter berdasarkan slug",
  parameters: [{"name":"slug","required":true,"example":"solo-leveling-ragnarok"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/manga/keikomik/detail", 'GET', values, cdn);
  }
};
