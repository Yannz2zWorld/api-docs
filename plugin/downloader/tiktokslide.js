'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Tiktokslide",
  category: "Downloader",
  path: "/api/downloader/tiktokslide",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Download dari Tiktokslide: kirim link, dapat media/file-nya.",
  parameters: [
    { name: "url", required: true, example: "https://www.tiktok.com/@tiktok/video/7106594312292453675", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/download/tiktokslide", 'GET', values, cdn);
  }
};
