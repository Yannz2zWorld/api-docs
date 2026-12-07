'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Npm Search",
  category: "Search",
  path: "/api/search/npm-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Search package nodejs",
  parameters: [{"name":"q","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/search/npm", 'GET', values, cdn);
  }
};
