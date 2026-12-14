'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "TikTok Downloader",
  category: "Downloader",
  path: "/api/downloader/tiktok-v4",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Download dari TikTok Downloader: kirim link, dapat media/file-nya.",
  parameters: [
    { name: "url", required: true, example: "https://www.tiktok.com/@tiktok/video/7106594312292453675", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/downloader/tiktok", 'GET', values, cdn);
  }
};
