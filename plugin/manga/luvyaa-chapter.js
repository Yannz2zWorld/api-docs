'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Luvyaa — Chapter",
  category: "Manga",
  path: "/api/manga/luvyaa/chapter",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Fetch chapter page images from Luvyaa.",
  parameters: [
    {name: "url",required: false,description: "url"},
    {name: "slug",required: false,description: "slug"},
    {name: "chapter",required: false,description: "chapter"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/luvyaa/chapter', 'GET', values, cdn);
  }
};
