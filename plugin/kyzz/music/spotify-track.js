'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Spotify Track",
  category: "Music",
  path: "/api/music/spotify/track",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Detail track Spotify. Bisa pakai ID, URL lengkap, atau Spotify URI",
  parameters: [{"name":"id","required":true,"example":"https://open.spotify.com/track/23WxsmliKISYaCfam8iPPG"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/music/spotify/track", 'GET', values, cdn);
  }
};
