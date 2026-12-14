'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "TikTok WM Downloader Get",
  category: "Downloader",
  path: "/api/downloader/tikwm",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Download dari TikTok WM Downloader Get: kirim link, dapat media/file-nya.",
  parameters: [
    { name: "action", required: true, description: "Jenis aksi" },
    { name: "url", required: false, description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/downloader/tikwm", 'GET', values, cdn);
  }
};
