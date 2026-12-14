'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Slideshare",
  category: "Downloader",
  path: "/api/downloader/slideshare",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Download dari Slideshare: kirim link, dapat media/file-nya.",
  parameters: [
    { name: "url", required: true, example: "https://files.catbox.moe/8u0z6w.jpg", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/download/slideshare", 'GET', values, cdn);
  }
};
