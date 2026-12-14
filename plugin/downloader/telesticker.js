'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Telesticker",
  category: "Downloader",
  path: "/api/downloader/telesticker",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Download dari Telesticker: kirim link, dapat media/file-nya.",
  parameters: [
    { name: "url", required: true, description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/download/telesticker", 'GET', values, cdn);
  }
};
