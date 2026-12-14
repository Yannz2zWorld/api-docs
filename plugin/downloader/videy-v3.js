'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Videy",
  category: "Downloader",
  path: "/api/downloader/videy-v3",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Download dari Videy: kirim link, dapat media/file-nya.",
  parameters: [
    { name: "url", required: true, example: "https://files.catbox.moe/8u0z6w.jpg", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/dowloader/videy", 'GET', values, cdn);
  }
};
