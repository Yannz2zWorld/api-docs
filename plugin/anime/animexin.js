'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Animexin Detail",
  category: "Anime",
  path: "/api/anime/animexin",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Animexin Detail (anime).",
  parameters: [
    { name: "action", required: true, example: "home", description: "Pilihan: home, search, detail, episodes, stream, genre" },
    { name: "q", required: false, example: "naruto", description: "Kata kunci" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/donghua/animexin", 'GET', values, cdn);
  }
};
