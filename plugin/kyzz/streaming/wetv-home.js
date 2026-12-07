'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "WeTV Home",
  category: "Streaming",
  path: "/api/streaming/wetv/home",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan konten beranda WeTV Indonesia: banner carousel, ranking terpopuler, kategori utama, dan kata kunci trending",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/wetv/home", 'GET', values, cdn);
  }
};
