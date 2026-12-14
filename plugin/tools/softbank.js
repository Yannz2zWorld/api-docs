'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Softbank",
  category: "Tools",
  path: "/api/tools/softbank",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Softbank.",
  parameters: [
    { name: "emoji", required: true, example: "😀", description: "emoji" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/emoji/softbank", 'GET', values, cdn);
  }
};
