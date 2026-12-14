'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Komiku — Detail",
  category: "Manga",
  path: "/api/manga/komiku/detail-v3",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get detailed information, synopsis, and episode/chapter list from Komiku.",
  parameters: [
    {name: "url",required: true,description: "url"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/komiku/detail', 'GET', values, cdn);
  }
};
