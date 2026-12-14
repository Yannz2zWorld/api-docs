'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "HentaiXYuri — Latest",
  category: "Manga",
  path: "/api/manga/hentaixyuri/latest",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get latest updated manga and doujinshi from HentaiXYuri.",
  parameters: [
    {name: "page",required: false,description: "page"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/hentaixyuri/latest', 'GET', values, cdn);
  }
};
