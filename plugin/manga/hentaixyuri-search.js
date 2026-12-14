'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "HentaiXYuri — Search",
  category: "Manga",
  path: "/api/manga/hentaixyuri/search",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search manga and doujinshi on HentaiXYuri.",
  parameters: [
    {name: "q",required: true,description: "q"},
    {name: "page",required: false,description: "page"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/hentaixyuri/search', 'GET', values, cdn);
  }
};
