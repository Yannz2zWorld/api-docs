'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "YouTube Music Audio Stream",
  category: "Music",
  path: "/api/music/ytmusic/stream",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan link audio stream YouTube Music",
  parameters: [{"name":"id","required":true,"example":"xukbqwRuN5w"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/music/ytmusic/stream", 'GET', values, cdn);
  }
};
