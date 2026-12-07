'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Aio downloader",
  category: "Downloader",
  path: "/api/download/aio-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Mengunduh video/audio/foto All in one downloader.",
  parameters: [{"name":"url","required":true,"example":"https://youtube.com/shorts/dsTXW9RRD3Q","description":"URL"}],
  async run({ values, cdn }) {
    return proxyDinonic("/download/v2/aio", 'GET', values, cdn);
  }
};
