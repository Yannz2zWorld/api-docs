'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Doujindesu Chapter",
  category: "Manga",
  path: "/api/manga/doujindesu",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Doujindesu Chapter.",
  parameters: [
    { name: "json", required: false, description: "json" },
    { name: "type", required: true, example: "latest", description: "type" },
    { name: "chapter", required: false, description: "chapter" },
    { name: "slug", required: false, description: "slug" },
    { name: "page", required: false, description: "page" },
    { name: "maxpages", required: false, description: "maxpages" },
    { name: "q", required: false, description: "Kata kunci" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/komik/doujindesu", 'GET', values, cdn);
  }
};
