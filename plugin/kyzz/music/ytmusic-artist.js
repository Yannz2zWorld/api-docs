'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "YouTube Music Artist",
  category: "Music",
  path: "/api/music/ytmusic/artist",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan detail informasi profil artis YouTube Music, daftar lagu teratas, album, dll",
  parameters: [{"name":"id","required":true,"example":"UCecnyZYofHiBVDJpx1XNYOQ"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/music/ytmusic/artist", 'GET', values, cdn);
  }
};
