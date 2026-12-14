'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Komikindo — Download",
  category: "Manga",
  path: "/api/manga/komikindo/download",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Fetch all images from a chapter on komikindo.ch.",
  parameters: [
    {name: "url",required: true,description: "url"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/komikindo/download', 'GET', values, cdn);
  }
};
