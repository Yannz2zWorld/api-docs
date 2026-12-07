'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "FictionMe Home",
  category: "Novel",
  path: "/api/novel/fictionme/home",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan daftar rekomendasi, featured, trending, dan pilihan editor dari homepage FictionMe",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/novel/fictionme/home", 'GET', values, cdn);
  }
};
