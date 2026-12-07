'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Loklok Navigation",
  category: "Streaming",
  path: "/api/streaming/loklok/nav",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan daftar navigasi dan kategori utama platform Loklok",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/loklok/nav", 'GET', values, cdn);
  }
};
