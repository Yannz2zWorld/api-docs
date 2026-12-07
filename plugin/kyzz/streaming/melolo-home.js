'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Melolo Drama Home",
  category: "Streaming",
  path: "/api/streaming/melolo/home",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan daftar rekomendasi drama trending dan kategori populer di Melolo",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/melolo/home", 'GET', values, cdn);
  }
};
