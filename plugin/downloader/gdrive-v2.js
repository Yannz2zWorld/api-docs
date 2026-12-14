'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Gdrive",
  category: "Downloader",
  path: "/api/downloader/gdrive-v2",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Download dari Gdrive: kirim link, dapat media/file-nya.",
  parameters: [
    { name: "url", required: true, example: "https://drive.google.com/file/d/1thDYWcS5p5FFhzTpTev7RUv0VFnNQyZ4/view", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/download/gdrive", 'GET', values, cdn);
  }
};
