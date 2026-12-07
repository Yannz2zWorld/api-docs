'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Dongha Subtitles",
  category: "Anime",
  path: "/api/anime/dongha/subtitles",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Daftar subtitle episode Dongha",
  parameters: [{"name":"episode_id","required":true,"example":"1"},{"name":"email","required":false},{"name":"password","required":false},{"name":"token","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/dongha/subtitles", 'GET', values, cdn);
  }
};
