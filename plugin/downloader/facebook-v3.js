'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Facebook Downloader",
  category: "Downloader",
  path: "/api/download/facebook-v3",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Download Facebook videos, reels, and audio in HD/SD with complete metadata.",
  parameters: [
    {name: "url",required: true,description: "Facebook video or reel URL"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/download/facebook', 'GET', values, cdn);
  }
};
