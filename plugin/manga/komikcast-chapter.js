'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "KomikCast — Chapter",
  category: "Manga",
  path: "/api/manga/komikcast/chapter",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Fetch chapter images from KomikCast.",
  parameters: [
    {name: "url",required: true,description: "url"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/komikcast/chapter', 'GET', values, cdn);
  }
};
