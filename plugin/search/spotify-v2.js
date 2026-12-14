'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Spotify Search",
  category: "Search",
  path: "/api/search/spotify-v2",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search for songs or playlists from Spotify (using TOTP Token Management).",
  parameters: [
    {name: "query",required: true,description: "query"},
    {name: "type",required: false,description: "type"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/search/spotify', 'GET', values, cdn);
  }
};
