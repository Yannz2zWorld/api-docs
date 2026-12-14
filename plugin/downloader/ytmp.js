'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "YouTube MP4",
  category: "Downloader",
  path: "/api/downloader/ytmp",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Download dari YouTube MP4: kirim link, dapat media/file-nya.",
  parameters: [
    { name: "url", required: true, example: "https://youtu.be/dQw4w9WgXcQ", description: "Link" },
    { name: "quality", required: false, example: "360p", description: "quality" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/downloader/ytmp4", 'GET', values, cdn);
  }
};
