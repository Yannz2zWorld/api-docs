'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Spotify Playlist",
  category: "Music",
  path: "/api/music/spotify/playlist",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Detail playlist Spotify beserta daftar lagu di dalamnya. Bisa pakai ID, URL lengkap, atau Spotify URI",
  parameters: [{"name":"id","required":true,"example":"https://open.spotify.com/playlist/4IfUIdWEonPys9mYs7zXna"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/music/spotify/playlist", 'GET', values, cdn);
  }
};
