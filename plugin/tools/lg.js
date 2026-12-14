'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Lg",
  category: "Tools",
  path: "/api/tools/lg",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Lg.",
  parameters: [
    { name: "emoji", required: true, example: "😀", description: "emoji" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/emoji/lg", 'GET', values, cdn);
  }
};
