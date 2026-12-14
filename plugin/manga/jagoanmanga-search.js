'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "JagoanManga — Search",
  category: "Manga",
  path: "/api/manga/jagoanmanga/search",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search manga across 10+ Indonesian manga sources via JagoanManga.",
  parameters: [
    {name: "q",required: true,description: "q"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/jagoanmanga/search', 'GET', values, cdn);
  }
};
