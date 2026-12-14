'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Google",
  category: "Tools",
  path: "/api/tools/google",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Google.",
  parameters: [
    { name: "emoji", required: true, example: "😀", description: "emoji" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/emoji/google", 'GET', values, cdn);
  }
};
