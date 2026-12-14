'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Luvyaa — Home",
  category: "Manga",
  path: "/api/manga/luvyaa/home",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Latest manhwa/comic updates from Luvyaa.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/luvyaa/home', 'GET', values, cdn);
  }
};
