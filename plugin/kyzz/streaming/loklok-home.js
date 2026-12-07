'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Loklok Home",
  category: "Streaming",
  path: "/api/streaming/loklok/home",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan konten rekomendasi halaman utama atau kategori berdasarkan ID navigasi di Loklok",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/loklok/home", 'GET', values, cdn);
  }
};
