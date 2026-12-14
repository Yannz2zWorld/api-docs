'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Instagram Downloader",
  category: "Downloader",
  path: "/api/download/instagram-v3",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Download videos and photos from Instagram Reels or Posts directly from instagram.com",
  parameters: [
    {name: "url",required: true,description: "url"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/download/instagram', 'GET', values, cdn);
  }
};
