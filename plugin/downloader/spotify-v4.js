'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Spotify Play",
  category: "Downloader",
  path: "/api/downloader/spotify-v4",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Download dari Spotify Play: kirim link, dapat media/file-nya.",
  parameters: [
    { name: "query", required: true, description: "Kata kunci" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/downloader/spotify2", 'GET', values, cdn);
  }
};
