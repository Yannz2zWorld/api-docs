'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Spotify",
  category: "Downloader",
  path: "/api/downloader/spotify-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Spotify song downloader",
  parameters: [{"name":"url","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/download/spotify", 'GET', values, cdn);
  }
};
