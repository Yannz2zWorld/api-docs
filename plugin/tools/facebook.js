'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Facebook",
  category: "Tools",
  path: "/api/tools/facebook",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Facebook.",
  parameters: [
    { name: "emoji", required: true, example: "😀", description: "emoji" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/emoji/facebook", 'GET', values, cdn);
  }
};
