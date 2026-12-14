'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Spotify Downloader",
  category: "Downloader",
  path: "/api/downloader/spotify-v3",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Download dari Spotify Downloader: kirim link, dapat media/file-nya.",
  parameters: [
    { name: "query", required: true, description: "Kata kunci" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/downloader/spotify", 'GET', values, cdn);
  }
};
