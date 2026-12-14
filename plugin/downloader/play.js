'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "YouTube Play",
  category: "Downloader",
  path: "/api/downloader/play",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Download dari YouTube Play: kirim link, dapat media/file-nya.",
  parameters: [
    { name: "query", required: true, description: "Kata kunci" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/downloader/play", 'GET', values, cdn);
  }
};
