'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Threads Downloader",
  category: "Downloader",
  path: "/api/downloader/threads-v2",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Download dari Threads Downloader: kirim link, dapat media/file-nya.",
  parameters: [
    { name: "url", required: true, example: "https://www.threads.net/@zuck/post/C8VUDYhyXyS", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/downloader/threads", 'GET', values, cdn);
  }
};
