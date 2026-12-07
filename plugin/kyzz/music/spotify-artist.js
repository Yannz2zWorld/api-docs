'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Spotify Artist",
  category: "Music",
  path: "/api/music/spotify/artist",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Detail artis Spotify: profil, followers, dan top tracks. Bisa pakai ID, URL lengkap, atau Spotify URI",
  parameters: [{"name":"id","required":true,"example":"https://open.spotify.com/artist/164Uj4eKjl6zTBKfJLFKKK"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/music/spotify/artist", 'GET', values, cdn);
  }
};
