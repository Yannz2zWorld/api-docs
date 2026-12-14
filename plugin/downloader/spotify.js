'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Spotify Downloader",
  category: "Downloader",
  path: "/api/download/spotify",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Download Spotify track directly as MP3 320kbps with full lyrics.",
  parameters: [
    {name: "url",required: true,description: "url"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/download/spotify', 'GET', values, cdn);
  }
};
