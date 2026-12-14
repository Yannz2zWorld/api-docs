'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Webtoon — Images",
  category: "Manga",
  path: "/api/manga/webtoon/download-v2",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Retrieve all image URLs for a webtoon episode.",
  parameters: [
    {name: "url",required: true,description: "url"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/webtoon/download', 'GET', values, cdn);
  }
};
