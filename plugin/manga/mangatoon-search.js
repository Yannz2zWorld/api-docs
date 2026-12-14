'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "MangaToon — Search",
  category: "Manga",
  path: "/api/manga/mangatoon/search",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search comics on MangaToon.",
  parameters: [
    {name: "q",required: true,description: "q"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/mangatoon/search', 'GET', values, cdn);
  }
};
