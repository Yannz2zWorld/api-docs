'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Lk21 Detail",
  category: "Streaming",
  path: "/api/streaming/lk2",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Nonton Lk21 Detail: daftar, cari, sama detail.",
  parameters: [
    { name: "action", required: true, description: "Jenis aksi" },
    { name: "id", required: false, description: "ID" },
    { name: "q", required: false, description: "Kata kunci" },
    { name: "type", required: false, description: "type" },
    { name: "server", required: false, description: "Pilihan: vidsrc, embedsu, vidsrcpro" },
    { name: "season", required: false, description: "season" },
    { name: "episode", required: false, description: "episode" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/streaming/lk21", 'GET', values, cdn);
  }
};
