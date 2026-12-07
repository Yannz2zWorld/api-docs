'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Spotify Download",
  category: "Music",
  path: "/api/music/spotify/download",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Download lagu dari Spotify. Bisa pakai URL track, ID track, atau Spotify URI",
  parameters: [{"name":"url","required":false,"example":"https://open.spotify.com/track/23WxsmliKISYaCfam8iPPG"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/music/spotify/download", 'GET', values, cdn);
  }
};
