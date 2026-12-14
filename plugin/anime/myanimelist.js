'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "MyAnimeList Detail",
  category: "Anime",
  path: "/api/anime/myanimelist",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "MyAnimeList Detail (anime).",
  parameters: [
    { name: "action", required: true, example: "home", description: "Jenis aksi" },
    { name: "url", required: false, example: "https://httpbin.org/image/jpeg", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/anime/myanimelist", 'GET', values, cdn);
  }
};
