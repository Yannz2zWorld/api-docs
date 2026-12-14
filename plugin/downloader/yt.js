'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Yt",
  category: "Downloader",
  path: "/api/downloader/yt",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Download dari Yt: kirim link, dapat media/file-nya.",
  parameters: [
    { name: "url", required: true, example: "https://youtu.be/dQw4w9WgXcQ", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/dowloader/yt", 'GET', values, cdn);
  }
};
