'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Bstation Beranda",
  category: "Streaming",
  path: "/api/streaming/bstation",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Nonton Bstation Beranda: daftar, cari, sama detail.",
  parameters: [
    { name: "type", required: true, example: "home", description: "type" },
    { name: "lang", required: false, description: "lang" },
    { name: "q", required: false, description: "Kata kunci" },
    { name: "filter", required: false, description: "Pilihan: ogv, ugc" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/streaming/bstation", 'GET', values, cdn);
  }
};
