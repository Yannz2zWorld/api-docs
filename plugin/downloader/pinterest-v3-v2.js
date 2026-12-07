'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Pinterest Downloader",
  category: "Downloader",
  path: "/api/download/pinterest-v3",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Download video atau gambar dari Pinterest dengan kualitas original",
  parameters: [{"name":"url","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/downloader/pinterest", 'GET', values, cdn);
  }
};
