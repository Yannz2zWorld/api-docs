'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "YouTube Music Playlist",
  category: "Music",
  path: "/api/music/ytmusic/playlist",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan detail informasi playlist dan daftar track lagu di YouTube Music",
  parameters: [{"name":"id","required":true,"example":"RDCLAK5uy_kfdX6jA0iZ-m_xJ2G-GZqH33zUv-9x270"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/music/ytmusic/playlist", 'GET', values, cdn);
  }
};
