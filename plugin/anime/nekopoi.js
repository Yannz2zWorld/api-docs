'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "NekoPoi Detail",
  category: "Anime",
  path: "/api/anime/nekopoi",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "NekoPoi Detail (anime).",
  parameters: [
    { name: "type", required: true, example: "latest", description: "type" },
    { name: "slug", required: false, description: "slug" },
    { name: "category", required: false, example: "hentai", description: "category" },
    { name: "q", required: false, description: "Kata kunci" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/anime/nekopoi", 'GET', values, cdn);
  }
};
