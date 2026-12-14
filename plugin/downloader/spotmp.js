'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "SpotMp3 Unduh",
  category: "Downloader",
  path: "/api/downloader/spotmp",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Download dari SpotMp3 Unduh: kirim link, dapat media/file-nya.",
  parameters: [
    { name: "action", required: true, example: "search", description: "Pilihan: search, info, download, stream" },
    { name: "query", required: false, description: "Kata kunci" },
    { name: "url", required: false, example: "https://open.spotify.com/track/4cOdK2wGLETKBW3PvgPWqT", description: "Link" },
    { name: "track_id", required: false, description: "track_id" },
    { name: "lyrics", required: false, description: "lyrics" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/download/spotmp3", 'GET', values, cdn);
  }
};
