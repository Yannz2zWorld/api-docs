'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Pinterest",
  category: "Downloader",
  path: "/api/downloader/pinterest",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Download dari Pinterest: kirim link, dapat media/file-nya.",
  parameters: [
    { name: "url", required: true, example: "https://pin.it/4CVodSq", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/download/pinterest", 'GET', values, cdn);
  }
};
