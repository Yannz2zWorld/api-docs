'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Anichin Ep",
  category: "Anime",
  path: "/api/anime/anichin",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Anichin Ep (anime).",
  parameters: [
    { name: "action", required: true, example: "home", description: "Jenis aksi" },
    { name: "slug", required: false, description: "slug" },
    { name: "genre", required: false, description: "genre" },
    { name: "page", required: false, description: "page" },
    { name: "status", required: false, description: "status" },
    { name: "query", required: false, description: "Kata kunci" },
    { name: "server", required: false, description: "Server/zone" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/Donghua/anichin", 'GET', values, cdn);
  }
};
