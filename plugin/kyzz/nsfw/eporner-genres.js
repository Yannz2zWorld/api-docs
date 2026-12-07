'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Eporner Genres",
  category: "Nsfw",
  path: "/api/nsfw/eporner/genres",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil daftar seluruh genre/kategori video yang tersedia di Eporner",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/nsfw/eporner/genres", 'GET', values, cdn);
  }
};
