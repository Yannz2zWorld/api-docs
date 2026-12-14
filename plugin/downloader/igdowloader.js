'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Igdowloader",
  category: "Downloader",
  path: "/api/downloader/igdowloader",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Download dari Igdowloader: kirim link, dapat media/file-nya.",
  parameters: [
    { name: "url", required: true, example: "https://www.instagram.com/p/C1Ck8sFLQUE/", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/dowloader/igdowloader", 'GET', values, cdn);
  }
};
