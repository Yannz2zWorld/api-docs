'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "LK21 Genres List",
  category: "Streaming",
  path: "/api/streaming/lk21/genres",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan semua daftar genre yang tersedia di LK21",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/lk21/genres", 'GET', values, cdn);
  }
};
