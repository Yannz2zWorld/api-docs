'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "YouTube Downloader V2",
  category: "Downloader",
  path: "/api/downloader/youtube-v2",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Download dari YouTube Downloader V2: kirim link, dapat media/file-nya.",
  parameters: [
    { name: "url", required: true, example: "https://youtu.be/dQw4w9WgXcQ", description: "Link" },
    { name: "quality", required: false, description: "quality" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/downloader/youtubev2", 'GET', values, cdn);
  }
};
