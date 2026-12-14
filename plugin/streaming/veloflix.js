'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Veloflix Bulk",
  category: "Streaming",
  path: "/api/streaming/veloflix",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Nonton Veloflix Bulk: daftar, cari, sama detail.",
  parameters: [
    { name: "action", required: true, description: "Pilihan: search, trending, platform, country, detail, season, stream, download, subtitles, bulk" },
    { name: "target", required: false, description: "target" },
    { name: "season", required: false, description: "season" },
    { name: "country", required: false, description: "country" },
    { name: "episode", required: false, description: "episode" },
    { name: "platform", required: false, description: "platform" },
    { name: "q", required: false, description: "Kata kunci" },
    { name: "provider", required: false, description: "provider" },
    { name: "languages", required: false, description: "languages" },
    { name: "limit", required: false, description: "limit" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/streaming/veloflix", 'GET', values, cdn);
  }
};
