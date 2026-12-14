'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "TikTok Downloader",
  category: "Downloader",
  path: "/api/download/tiktok-v3",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Download watermark-free TikTok videos, photo slides (with single-photo + audio MP4 merge), and audio via Direct Web & TikWM fallback.",
  parameters: [
    {name: "url",required: true,description: "url"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/download/tiktok', 'GET', values, cdn);
  }
};
