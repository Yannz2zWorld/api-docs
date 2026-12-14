'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "TikTok Comment Stickers",
  category: "Downloader",
  path: "/api/download/tiktok/sticker",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Scrape and retrieve all comment stickers and photos from a TikTok video.",
  parameters: [
    {name: "url",required: true,description: "url"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/download/tiktok/sticker', 'GET', values, cdn);
  }
};
