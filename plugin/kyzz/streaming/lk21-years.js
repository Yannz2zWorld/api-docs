'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "LK21 Years List",
  category: "Streaming",
  path: "/api/streaming/lk21/years",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan daftar tahun rilis film yang tersedia di LK21",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/lk21/years", 'GET', values, cdn);
  }
};
