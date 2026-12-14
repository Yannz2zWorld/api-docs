'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Youtube Mp3",
  category: "Downloader",
  path: "/api/downloader/ytmp-v2",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Download dari Youtube Mp3: kirim link, dapat media/file-nya.",
  parameters: [
    { name: "url", required: true, example: "https://youtu.be/dQw4w9WgXcQ", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/downloader/ytmp3", 'GET', values, cdn);
  }
};
