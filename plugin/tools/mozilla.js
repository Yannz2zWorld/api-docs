'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Mozilla",
  category: "Tools",
  path: "/api/tools/mozilla",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Mozilla.",
  parameters: [
    { name: "emoji", required: true, example: "😀", description: "emoji" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/emoji/mozilla", 'GET', values, cdn);
  }
};
