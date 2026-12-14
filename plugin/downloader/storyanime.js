'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Storyanime",
  category: "Downloader",
  path: "/api/downloader/storyanime",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Download dari Storyanime: kirim link, dapat media/file-nya.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/download/storyanime", 'GET', values, cdn);
  }
};
