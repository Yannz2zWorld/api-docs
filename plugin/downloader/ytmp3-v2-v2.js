'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Youtube MP3 Downloader",
  category: "Downloader",
  path: "/api/download/ytmp3-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Download audio YouTube dalam format MP3",
  parameters: [{"name":"url","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/download/ytmp3", 'GET', values, cdn);
  }
};
