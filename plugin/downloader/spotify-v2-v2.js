'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Spotify Downloader v2",
  category: "Downloader",
  path: "/api/download/spotify/v2-v2",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Download Spotify track MP3 and HD cover using Spotidown.",
  parameters: [
    {name: "url",required: true,example: "https://open.spotify.com/track/4xigPf2sigSPmuFH3qCelB",description: "Spotify track URL (e.g. https://open.spotify.com/track/...)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/download/spotify/v2', 'GET', values, cdn);
  }
};
