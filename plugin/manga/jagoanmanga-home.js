'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "JagoanManga — Home / Latest",
  category: "Manga",
  path: "/api/manga/jagoanmanga/home",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get latest updated manga across all connected Indonesian sources from JagoanManga homepage.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/jagoanmanga/home', 'GET', values, cdn);
  }
};
