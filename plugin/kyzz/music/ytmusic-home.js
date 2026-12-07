'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "YouTube Music Home",
  category: "Music",
  path: "/api/music/ytmusic/home",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan rekomendasi dan feed beranda YouTube Music terkini (quick picks, trending, sections)",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/music/ytmusic/home", 'GET', values, cdn);
  }
};
