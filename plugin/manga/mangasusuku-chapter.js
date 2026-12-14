'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "MangaSusuku — Chapter",
  category: "Manga",
  path: "/api/manga/mangasusuku/chapter",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Fetch chapter page images from MangaSusuku.",
  parameters: [
    {name: "url",required: true,description: "url"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/mangasusuku/chapter', 'GET', values, cdn);
  }
};
