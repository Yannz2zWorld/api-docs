'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Threads Downloader",
  category: "Downloader",
  path: "/api/downloader/threads-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Download video dan gambar dari postingan Meta Threads tanpa watermark",
  parameters: [{"name":"url","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/download/threads", 'GET', values, cdn);
  }
};
