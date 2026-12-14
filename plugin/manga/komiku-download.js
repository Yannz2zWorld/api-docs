'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Komiku — Chapter Images",
  category: "Manga",
  path: "/api/manga/komiku/download",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Fetch all chapter images for reading and downloading from Komiku.",
  parameters: [
    {name: "url",required: true,description: "url"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/komiku/download', 'GET', values, cdn);
  }
};
