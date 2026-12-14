'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "AIO Downloader",
  category: "Downloader",
  path: "/api/download/aio-v4",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Download videos/music from TikTok, YouTube, FB, IG, etc (Powered by J2Download).",
  parameters: [
    {name: "url",required: true,description: "url"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/download/aio', 'GET', values, cdn);
  }
};
