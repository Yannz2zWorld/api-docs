'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Spotify Lyrics",
  category: "Music",
  path: "/api/music/spotify-lyrics",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Spotify Lyrics.",
  parameters: [
    { name: "url", required: true, example: "https://open.spotify.com/track/4cOdK2wGLETKBW3PvgPWqT", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/music/spotify-lyrics", 'GET', values, cdn);
  }
};
