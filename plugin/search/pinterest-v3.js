'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Pinterest",
  category: "Search",
  path: "/api/search/pinterest-v3",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Search pinterest image",
  parameters: [{"name":"q","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/search/pinterest", 'GET', values, cdn);
  }
};
