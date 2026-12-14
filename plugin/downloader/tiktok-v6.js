'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Tiktok Downloader V3",
  category: "Downloader",
  path: "/api/downloader/tiktok-v6",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Download dari Tiktok Downloader V3: kirim link, dapat media/file-nya.",
  parameters: [
    { name: "url", required: true, example: "https://www.tiktok.com/@tiktok/video/7106594312292453675", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/downloader/tiktokv3", 'GET', values, cdn);
  }
};
