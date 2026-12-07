'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Youtube Search",
  category: "Search",
  path: "/api/search/yts-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Search video youtube",
  parameters: [{"name":"q","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/search/youtube", 'GET', values, cdn);
  }
};
