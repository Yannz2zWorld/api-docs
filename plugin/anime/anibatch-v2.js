'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "AniBatch Detail",
  category: "Anime",
  path: "/api/anime/anibatch-v2",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "AniBatch Detail (anime).",
  parameters: [
    { name: "action", required: true, example: "search", description: "Pilihan: search, detail, episodes, stream, download" },
    { name: "q", required: false, example: "naruto", description: "Kata kunci" },
    { name: "ep", required: false, description: "ep" },
    { name: "quality", required: false, description: "quality" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/anime/anibatch", 'GET', values, cdn);
  }
};
