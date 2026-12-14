'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Pastebin",
  category: "Downloader",
  path: "/api/downloader/pastebin",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Download dari Pastebin: kirim link, dapat media/file-nya.",
  parameters: [
    { name: "url", required: true, example: "https://pastebin.com/raw/V2t5Tfqb", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/download/pastebin", 'GET', values, cdn);
  }
};
