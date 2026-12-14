'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Komikindo — Info",
  category: "Manga",
  path: "/api/manga/komikindo/info",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Fetch manga details and chapter list from komikindo.ch.",
  parameters: [
    {name: "url",required: true,description: "url"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/komikindo/info', 'GET', values, cdn);
  }
};
