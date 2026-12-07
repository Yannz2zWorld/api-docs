'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Happymod Search",
  category: "Search",
  path: "/api/search/happymod-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Search apk mod and games on HappyMod",
  parameters: [{"name":"q","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/search/happymod", 'GET', values, cdn);
  }
};
