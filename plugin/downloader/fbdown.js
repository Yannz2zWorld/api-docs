'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Fbdown",
  category: "Downloader",
  path: "/api/downloader/fbdown",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Download dari Fbdown: kirim link, dapat media/file-nya.",
  parameters: [
    { name: "url", required: true, example: "https://www.facebook.com/watch/?v=1393572814172251", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/dowloader/fbdown", 'GET', values, cdn);
  }
};
