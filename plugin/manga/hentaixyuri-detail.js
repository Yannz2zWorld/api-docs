'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "HentaiXYuri — Detail",
  category: "Manga",
  path: "/api/manga/hentaixyuri/detail",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get manga details and chapters from HentaiXYuri.",
  parameters: [
    {name: "slug",required: true,description: "slug"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/hentaixyuri/detail', 'GET', values, cdn);
  }
};
