'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Eporner Home",
  category: "Nsfw",
  path: "/api/nsfw/eporner/home",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil konten video terbaru, top mingguan, populer, dan kategori dari Eporner",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/nsfw/eporner/home", 'GET', values, cdn);
  }
};
