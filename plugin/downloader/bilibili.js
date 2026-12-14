'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Bilibili & Bstation Downloader",
  category: "Downloader",
  path: "/api/download/bilibili",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Download videos and extract streaming links (up to 720p/1080p+) from Bilibili & Bstation without watermark.",
  parameters: [
    {name: "url",required: true,description: "url"},
    {name: "cookie",required: false,description: "cookie"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/download/bilibili', 'GET', values, cdn);
  }
};
