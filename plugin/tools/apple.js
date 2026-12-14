'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Apple",
  category: "Tools",
  path: "/api/tools/apple",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Apple.",
  parameters: [
    { name: "emoji", required: true, example: "😀", description: "emoji" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/emoji/apple", 'GET', values, cdn);
  }
};
