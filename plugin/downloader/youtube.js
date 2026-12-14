'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "YouTube Downloader",
  category: "Downloader",
  path: "/api/downloader/youtube",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Download dari YouTube Downloader: kirim link, dapat media/file-nya.",
  parameters: [
    { name: "url", required: true, description: "Link" },
    { name: "Format", required: false, description: "Pilihan: mp3, 144, 240, 360, 480, 720, 1080" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/downloader/youtube", 'GET', values, cdn);
  }
};
