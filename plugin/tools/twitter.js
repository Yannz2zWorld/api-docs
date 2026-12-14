'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Twitter",
  category: "Tools",
  path: "/api/tools/twitter",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Twitter.",
  parameters: [
    { name: "emoji", required: true, example: "😀", description: "emoji" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/emoji/twitter", 'GET', values, cdn);
  }
};
