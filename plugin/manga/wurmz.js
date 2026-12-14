'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Wurmz Komik Detail",
  category: "Manga",
  path: "/api/manga/wurmz",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Wurmz Komik Detail.",
  parameters: [
    { name: "action", required: true, example: "list", description: "Jenis aksi" },
    { name: "type", required: false, example: "manga", description: "type" },
    { name: "slug", required: false, description: "slug" },
    { name: "url", required: false, description: "Link" },
    { name: "chapters", required: false, description: "chapters" },
    { name: "genre", required: false, description: "genre" },
    { name: "page", required: false, description: "page" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/komik/wurmz", 'GET', values, cdn);
  }
};
