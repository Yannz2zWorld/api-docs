'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "LK21 Home",
  category: "Streaming",
  path: "/api/streaming/lk21/home",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan data homepage LK21 (Sections & Latest movies)",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/lk21/home", 'GET', values, cdn);
  }
};
