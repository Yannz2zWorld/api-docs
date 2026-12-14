'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "JagoanManga — Detail",
  category: "Manga",
  path: "/api/manga/jagoanmanga/detail",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get manga details, synopsis, cover, and all chapter links from JagoanManga.",
  parameters: [
    {name: "url",required: true,description: "url"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/jagoanmanga/detail', 'GET', values, cdn);
  }
};
