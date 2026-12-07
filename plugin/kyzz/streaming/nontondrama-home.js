'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "NontonDrama Home",
  category: "Streaming",
  path: "/api/streaming/nontondrama/home",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan daftar rekomendasi, drama terbaru, film unggulan, dan serial terpopuler di NontonDrama",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/nontondrama/home", 'GET', values, cdn);
  }
};
