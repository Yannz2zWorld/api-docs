'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Dongworld Stream",
  category: "Anime",
  path: "/api/anime/dongworld/stream",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil link direct download / stream video episode donghua",
  parameters: [{"name":"slug","required":true,"example":"swallowed-star-1"},{"name":"all","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/dongworld/stream", 'GET', values, cdn);
  }
};
