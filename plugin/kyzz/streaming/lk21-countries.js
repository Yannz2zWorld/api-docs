'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "LK21 Countries List",
  category: "Streaming",
  path: "/api/streaming/lk21/countries",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan daftar negara asal film yang tersedia di LK21",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/lk21/countries", 'GET', values, cdn);
  }
};
