'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Youtube Play V2",
  category: "Downloader",
  path: "/api/downloader/ytplay-v2",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Download dari Youtube Play V2: kirim link, dapat media/file-nya.",
  parameters: [
    { name: "q", required: true, description: "Kata kunci" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/downloader/ytplayv2", 'GET', values, cdn);
  }
};
