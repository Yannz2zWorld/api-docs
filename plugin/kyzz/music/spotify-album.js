'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Spotify Album",
  category: "Music",
  path: "/api/music/spotify/album",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Detail album Spotify lengkap beserta daftar track. Bisa pakai ID, URL lengkap, atau Spotify URI",
  parameters: [{"name":"id","required":true,"example":"https://open.spotify.com/album/7z2Nuz41dkU9ruY5Qkva2L"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/music/spotify/album", 'GET', values, cdn);
  }
};
