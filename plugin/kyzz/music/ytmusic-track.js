'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "YouTube Music Track Detail",
  category: "Music",
  path: "/api/music/ytmusic/track",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan detail informasi track lagu YouTube Music berdasarkan ID video/track",
  parameters: [{"name":"id","required":true,"example":"xukbqwRuN5w"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/music/ytmusic/track", 'GET', values, cdn);
  }
};
