'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "AIO Downloader v4",
  category: "Downloader",
  path: "/api/downloader/aio-v5",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Download dari AIO Downloader v4: kirim link, dapat media/file-nya.",
  parameters: [
    { name: "url", required: true, example: "https://www.tiktok.com/@tiktok/video/7106594312292453675", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/downloader/aio4", 'GET', values, cdn);
  }
};
