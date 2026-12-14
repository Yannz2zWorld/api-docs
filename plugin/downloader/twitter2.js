'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Twitter2",
  category: "Downloader",
  path: "/api/downloader/twitter2",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Download dari Twitter2: kirim link, dapat media/file-nya.",
  parameters: [
    { name: "url", required: true, example: "https://twitter.com/elonmusk/status/1585341984679469056", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/download/twitter2", 'GET', values, cdn);
  }
};
