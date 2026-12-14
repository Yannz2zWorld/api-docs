'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "TikTok Stiker",
  category: "Downloader",
  path: "/api/downloader/tiktokstiker",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Download dari TikTok Stiker: kirim link, dapat media/file-nya.",
  parameters: [
    { name: "url", required: true, example: "https://www.tiktok.com/@tiktok/video/7106594312292453675", description: "Link" },
    { name: "pages", required: false, description: "pages" },
    { name: "limit", required: false, description: "limit" },
    { name: "replies", required: false, description: "replies" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/downloader/tiktokstiker", 'GET', values, cdn);
  }
};
