'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "HentaiXYuri — Chapter",
  category: "Manga",
  path: "/api/manga/hentaixyuri/chapter",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get chapter reading images from HentaiXYuri.",
  parameters: [
    {name: "slug",required: true,description: "slug"},
    {name: "chapter",required: false,description: "chapter"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/hentaixyuri/chapter', 'GET', values, cdn);
  }
};
