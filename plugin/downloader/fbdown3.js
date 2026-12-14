'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Fbdown3",
  category: "Downloader",
  path: "/api/downloader/fbdown3",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Download dari Fbdown3: kirim link, dapat media/file-nya.",
  parameters: [
    { name: "url", required: true, example: "https://www.facebook.com/watch/?v=1393572814172251", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/dowloader/fbdown3", 'GET', values, cdn);
  }
};
