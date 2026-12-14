'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Samsung",
  category: "Tools",
  path: "/api/tools/samsung",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Samsung.",
  parameters: [
    { name: "emoji", required: true, example: "😀", description: "emoji" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/emoji/samsung", 'GET', values, cdn);
  }
};
