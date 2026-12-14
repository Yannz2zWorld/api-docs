'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Pixiv Downloader",
  category: "Downloader",
  path: "/api/download/pixiv",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Download original quality artworks, illustrations, manga chapters, and ugoira animations from Pixiv.",
  parameters: [
    {name: "url",required: true,description: "Pixiv artwork URL (e.g. https://www.pixiv.net/en/artworks/140577981) or numeric ID"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/download/pixiv', 'GET', values, cdn);
  }
};
