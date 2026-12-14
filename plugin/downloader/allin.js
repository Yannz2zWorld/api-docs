'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Allin",
  category: "Downloader",
  path: "/api/downloader/allin",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Download dari Allin: kirim link, dapat media/file-nya.",
  parameters: [
    { name: "url", required: true, example: "https://files.catbox.moe/8u0z6w.jpg", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/download/allin", 'GET', values, cdn);
  }
};
