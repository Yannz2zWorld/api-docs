'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Remini",
  category: "Tools",
  path: "/api/tools/remini-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "HD quality image",
  parameters: [{"name":"url","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/ai/remini", 'GET', values, cdn);
  }
};
