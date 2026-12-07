'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "MP4Upload",
  category: "Downloader",
  path: "/api/download/mp4upload-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "MP4Upload Video Downloader",
  parameters: [{"name":"url","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/download/mp4upload", 'GET', values, cdn);
  }
};
