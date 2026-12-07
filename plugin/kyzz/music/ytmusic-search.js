'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "YouTube Music Search",
  category: "Music",
  path: "/api/music/ytmusic/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari lagu, artis, album, atau playlist di YouTube Music",
  parameters: [{"name":"query","required":true,"example":"coldplay"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/music/ytmusic/search", 'GET', values, cdn);
  }
};
