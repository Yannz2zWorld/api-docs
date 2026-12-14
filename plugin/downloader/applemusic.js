'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Apple Music Downloader",
  category: "Downloader",
  path: "/api/download/applemusic",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Download MP3 audio tracks from Apple Music via Aplmate.",
  parameters: [
    {name: "url",required: true,description: "url"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/download/applemusic', 'GET', values, cdn);
  }
};
