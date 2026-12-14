'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "MediaFire Downloader V3",
  category: "Downloader",
  path: "/api/downloader/mediafire",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Download dari MediaFire Downloader V3: kirim link, dapat media/file-nya.",
  parameters: [
    { name: "url", required: true, example: "https://www.mediafire.com/file/941xczxhn27qbby/GBWA_V12.25FF-By.SamMods-.apk/file", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/downloader/mediafirev3", 'GET', values, cdn);
  }
};
