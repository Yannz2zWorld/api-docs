'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Spotify Search",
  category: "Music",
  path: "/api/music/spotify/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari lagu, album, artis, atau playlist di Spotify. Contoh: \"APT Rose Bruno Mars\", \"Billie Eilish\", \"Bohemian Rhapsody\"",
  parameters: [{"name":"query","required":true,"example":"APT Rose Bruno Mars"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/music/spotify/search", 'GET', values, cdn);
  }
};
