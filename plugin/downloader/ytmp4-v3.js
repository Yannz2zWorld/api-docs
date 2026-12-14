'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "YouTube Video Downloader (ytmp4)",
  category: "Downloader",
  path: "/api/download/ytmp4-v3",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Download YouTube videos in multiple resolutions powered by VidsSave.",
  parameters: [
    {name: "url",required: true,description: "url"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/download/ytmp4', 'GET', values, cdn);
  }
};
