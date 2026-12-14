'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Capcut",
  category: "Downloader",
  path: "/api/downloader/capcut",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Download dari Capcut: kirim link, dapat media/file-nya.",
  parameters: [
    { name: "url", required: true, example: "https://www.capcut.com/template-detail/7299286607478181121", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/dowloader/capcut", 'GET', values, cdn);
  }
};
