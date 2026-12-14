'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Cuaca",
  category: "Tools",
  path: "/api/tools/cuaca",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Cuaca.",
  parameters: [
    { name: "query", required: true, description: "Kata kunci" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/tools/cuaca", 'GET', values, cdn);
  }
};
