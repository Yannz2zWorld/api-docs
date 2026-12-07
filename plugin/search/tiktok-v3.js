'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Tiktok Search",
  category: "Search",
  path: "/api/search/tiktok-v3",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Search video tiktok",
  parameters: [{"name":"q","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/search/tiktok", 'GET', values, cdn);
  }
};
