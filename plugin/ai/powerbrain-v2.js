'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "PowerBrain",
  category: "Ai",
  path: "/api/ai/powerbrain-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "AI analis strategis tingkat tinggi",
  parameters: [{"name":"prompt","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/ai/powerbrain", 'GET', values, cdn);
  }
};
