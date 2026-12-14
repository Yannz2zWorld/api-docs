'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Soundcloud",
  category: "Downloader",
  path: "/api/downloader/soundcloud",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Download dari Soundcloud: kirim link, dapat media/file-nya.",
  parameters: [
    { name: "url", required: true, example: "https://soundcloud.com/rick-astley-official/never-gonna-give-you-up-4", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/dowloader/soundcloud", 'GET', values, cdn);
  }
};
