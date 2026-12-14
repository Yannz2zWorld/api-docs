'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Douyin Video & Slide Downloader",
  category: "Downloader",
  path: "/api/download/douyin-v3",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Download watermark-free MP4 videos or slide image collections from Douyin (TikTok China).",
  parameters: [
    {name: "url",required: true,description: "Douyin URL (v.douyin.com / www.douyin.com) or Video ID"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/download/douyin', 'GET', values, cdn);
  }
};
