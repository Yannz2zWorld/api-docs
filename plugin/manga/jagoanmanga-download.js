'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "JagoanManga — Chapter Images",
  category: "Manga",
  path: "/api/manga/jagoanmanga/download",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get all page images for a chapter from JagoanManga.",
  parameters: [
    {name: "url",required: true,description: "url"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/jagoanmanga/download', 'GET', values, cdn);
  }
};
