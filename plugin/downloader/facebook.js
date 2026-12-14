'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Facebook Downloader",
  category: "Downloader",
  path: "/api/downloader/facebook",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Download dari Facebook Downloader: kirim link, dapat media/file-nya.",
  parameters: [
    { name: "url", required: true, example: "https://www.facebook.com/watch/?v=1393572814172251", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/downloader/facebook", 'GET', values, cdn);
  }
};
