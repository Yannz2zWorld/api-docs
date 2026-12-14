'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "SoundCloud Downloader",
  category: "Downloader",
  path: "/api/download/soundcloud-v3",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Download high-quality MP3 audio, cover artwork, and track details from SoundCloud tracks and playlists.",
  parameters: [
    {name: "url",required: true,description: "url"},
    {name: "quality",required: false,description: "quality"},
    {name: "format",required: false,description: "format"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/download/soundcloud', 'GET', values, cdn);
  }
};
