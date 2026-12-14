'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Snackvideo",
  category: "Downloader",
  path: "/api/downloader/snackvideo-v3",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Download dari Snackvideo: kirim link, dapat media/file-nya.",
  parameters: [
    { name: "url", required: true, example: "https://s.snackvideo.com/p/j9jKr9dR", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/download/snackvideo", 'GET', values, cdn);
  }
};
