'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Venice AI",
  category: "Ai",
  path: "/api/ai/venice-v3",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "AI imut, lucu, dan ceria",
  parameters: [{"name":"prompt","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/ai/venice", 'GET', values, cdn);
  }
};
