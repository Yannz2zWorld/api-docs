'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "WebPilot",
  category: "Ai",
  path: "/api/ai/webpilot-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "AI dengan gaya deep research",
  parameters: [{"name":"prompt","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/ai/webpilot", 'GET', values, cdn);
  }
};
