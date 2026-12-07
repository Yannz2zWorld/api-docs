'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Playstore Search",
  category: "Search",
  path: "/api/search/playstore-v3",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Search apk playstore",
  parameters: [{"name":"q","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/search/playstore", 'GET', values, cdn);
  }
};
