'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Dongha Stream",
  category: "Anime",
  path: "/api/anime/dongha/stream",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Sumber video HLS/MP4 & subtitle Dongha",
  parameters: [{"name":"episode_id","required":true,"example":"1"},{"name":"email","required":false},{"name":"password","required":false},{"name":"token","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/dongha/stream", 'GET', values, cdn);
  }
};
