'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "KomikCast — Latest",
  category: "Manga",
  path: "/api/manga/komikcast/latest",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "List of newly released comics from KomikCast.",
  parameters: [
    {name: "page",required: false,description: "page"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/komikcast/latest', 'GET', values, cdn);
  }
};
