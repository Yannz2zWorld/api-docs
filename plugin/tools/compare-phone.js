'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Compare Phone",
  category: "Tools",
  path: "/api/tools/compare-phone",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Compare Phone.",
  parameters: [
    { name: "hp1", required: true, description: "hp1" },
    { name: "hp2", required: true, description: "hp2" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/tools/compare-phone", 'GET', values, cdn);
  }
};
