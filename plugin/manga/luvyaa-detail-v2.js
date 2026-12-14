'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Luvyaa — Detail",
  category: "Manga",
  path: "/api/manga/luvyaa/detail-v2",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Comic details and chapter list from Luvyaa.",
  parameters: [
    {name: "slug",required: true,description: "slug"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/luvyaa/detail', 'GET', values, cdn);
  }
};
